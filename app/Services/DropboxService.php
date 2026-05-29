<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Exception;

class DropboxService
{
    protected string $token;

    public function __construct()
    {
        $this->token = config('services.dropbox.token');  
    }

    /**
     * Upload file to Dropbox
     *
     * @param string $type cad|pdf
     * @param string $originalName
     * @param string $content binary file content
     * @return array
     * @throws Exception
     */
    public function upload(string $type, string $originalName, string $content): array
    {
        if (!$this->token) {
            throw new Exception('Dropbox token not configured');
        }

        $path = $this->buildPath($type, $originalName);

        $arg = [
            'path' => mb_convert_encoding($path, 'UTF-8', 'UTF-8'),
            // 'mode' => 'add',
            // 'autorename' => true,
            'mode' => 'overwrite',
            'autorename' => false,
            'mute' => false,
        ];

        try {
            $res = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->token,
                'Dropbox-API-Arg' => json_encode(
                    $arg,
                    JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
                ),
                'Content-Type' => 'application/octet-stream',
            ])
            ->timeout(120)
            ->withBody($content, 'application/octet-stream')
            ->post('https://content.dropboxapi.com/2/files/upload');

        } catch (\JsonException $e) {
            throw new Exception('JSON encode failed: ' . $e->getMessage());
        }

        if (!$res->successful()) {
            throw new Exception(
                'Dropbox upload failed: ' . $res->status() . ' ' . $res->body()
            );
        }

        return $res->json();
    }
    // public function upload(string $type, string $originalName, $content): array
    // {
    //     if (!$this->token) {
    //         throw new Exception('Dropbox token not configured');
    //     }

    //     $path = $this->buildPath($type, $originalName);

    //     $arg = [
    //         'path' => mb_convert_encoding($path, 'UTF-8', 'UTF-8'),
    //         'mode' => 'overwrite',
    //         'autorename' => false,
    //         'mute' => false,
    //     ];

    //     $res = Http::withHeaders([
    //         'Authorization' => 'Bearer ' . $this->token,
    //         'Dropbox-API-Arg' => json_encode($arg, JSON_UNESCAPED_UNICODE),
    //         'Content-Type' => 'application/octet-stream',
    //     ])
    //     ->timeout(120)
    //     ->withBody(
    //         is_resource($content) ? stream_get_contents($content) : $content,
    //         'application/octet-stream'
    //     )
    //     ->post('https://content.dropboxapi.com/2/files/upload');

    //     if (!$res->successful()) {
    //         throw new Exception('Upload failed: ' . $res->body());
    //     }

    //     return $res->json();
    // }

    protected function buildPath(string $type, string $fileName): string
    {
        $allowed = ['cad', 'pdf', 'incoming', 'outgoing'];

        if (!in_array($type, $allowed, true)) {
            throw new Exception('Invalid Dropbox folder type');
        }

        $safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $fileName);

        
        if ($type === 'incoming') {

            if ($this->isPLSFile($fileName)) {
                return '/incoming/Ref/' . $safeName;
            }

            return '/incoming/' . $safeName;
        }

        if ($type === 'outgoing') {

             if ($this->isPLSFile($fileName)) {
                return '/outgoing/Ref/' . $safeName;
            }
            
            return '/outgoing/' . $safeName;
        }

        return '/drawings/' . $type . '/' . $safeName;
    }

    public function getTemporaryLink(string $path): string
    {
        if (!$this->token) {
            throw new Exception('Dropbox token not configured');
        }

        $res = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Content-Type'  => 'application/json',
        ])
        ->timeout(120)
        ->post('https://api.dropboxapi.com/2/files/get_temporary_link',
            [
                'path' => $path
            ]
        );

        if (!$res->successful()) {
            throw new Exception(
                'Dropbox temp link failed: ' . $res->status() . ' ' . $res->body()
            );
        }

        return $res->json()['link'];
    }

    public function createSharedLink(string $path): ?string
    {
        if (!$this->token) {
            throw new Exception('Dropbox token not configured');
        }

        // 1. เช็คก่อนว่ามี link อยู่แล้วไหม
        $check = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Content-Type'  => 'application/json',
        ])->post(
            'https://api.dropboxapi.com/2/sharing/list_shared_links',
            [
                'path' => $path,
                'direct_only' => true
            ]
        );

        if ($check->successful()) {
            $links = $check->json()['links'] ?? [];

            if (!empty($links)) {
                // ✅ มีอยู่แล้ว → ใช้ของเดิม
                return $links[0]['url'];
            }
        }

        // 2. ไม่มี → ค่อยสร้างใหม่
        $res = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Content-Type'  => 'application/json',
        ])->post(
            'https://api.dropboxapi.com/2/sharing/create_shared_link_with_settings',
            [
                'path' => $path
            ]
        );

        // 3. กัน error shared_link_already_exists (เผื่อ race condition)
        if (!$res->successful()) {

            $body = $res->json();

            if (
                $res->status() === 409 &&
                isset($body['error']['.tag']) &&
                $body['error']['.tag'] === 'shared_link_already_exists'
            ) {
                // ดึง link จาก error มาใช้
                return $body['error']['shared_link_already_exists']['metadata']['url'] ?? null;
            }

            throw new Exception(
                'Dropbox shared link failed: ' . $res->status() . ' ' . $res->body()
            );
        }

        return $res->json()['url'] ?? null;
    }

    private function isPLSFile(string $fileName): bool
    {
        $name = strtoupper(pathinfo($fileName, PATHINFO_FILENAME));
        return preg_match('/^PLS\d-/', $name);
    }

}
