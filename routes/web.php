<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use App\Http\Controllers\CDCSController;
use App\Http\Controllers\UserPermissionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DrawingController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');


Route::middleware(['auth', 'verified'])->group(function () {
    
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('CDCS', function () {
        return Inertia::render('CDCS');
    })->name('CDCS');

    Route::get('drawings', function () {
        return Inertia::render('Drawings');
    })->name('drawings');

    Route::get('SetupData', function () {
        return Inertia::render('SetupData');
    })->name('SetupData');

    // Route::get('/importData/{transmittal}', 
    //     [DrawingController::class, 'importPage']
    // )->name('importData');

    Route::get('/importData/{submission_no}/{revision}', 
        [DrawingController::class, 'importPage']
    )->name('importData');

    // Route::get('RegisterDwg', function () {
    //     return Inertia::render('RegisterDwg');
    // })->name('RegisterDwg');

    Route::get('/RegisterDwg', [DrawingController::class, 'registerIndex'])
    ->name('registerdwg.index');

    Route::get('Register_In', function () {
        return Inertia::render('Register_In');
    })->name('Register_In');

    Route::get('Register_Out', function () {
        return Inertia::render('Register_Out');
    })->name('Register_Out');

    Route::get('users', [UserController::class, 'index'])->name('users');

    Route::get('Adduser', [UserController::class, 'create'])->name('Adduser');

    Route::get('usersaccount', [UserPermissionController::class, 'index'])->name('usersaccount');
    
    Route::get('CDCS', [CDCSController::class, 'index'])
    ->name('CDCS');

    Route::post('CDCS/search', [CDCSController::class, 'search'])->name('CDCS.search');

    Route::post('users-permissions/update', [UserPermissionController::class, 'update'])
      ->name('users.updatePermissions');
    
    Route::get('/CDCS/export/incoming', [CDCSController::class, 'exportIncoming'])
    ->name('cdcs.export.incoming');

    // Route::put('/incoming/{id}', [CDCSController::class, 'updateIncoming']);

    Route::get('/CDCS/export/outgoing', [CDCSController::class, 'exportOutgoing'])
    ->name('cdcs.export.outgoing');

    Route::post('/CDCS/register-in', [CDCSController::class, 'RegRefIn'])
    ->name('cdcs.register.in');

    Route::post('/CDCS/register-out', [CDCSController::class, 'RegRefOut'])
    ->name('cdcs.register.out');

    Route::get('/CDCS/incoming/{id}', [CDCSController::class, 'showIncoming'])
    ->name('cdcs.incoming.show');

    Route::get('/CDCS/outgoing/{id}', [CDCSController::class, 'detailOut'])
    ->name('cdcs.register.out.detail');

    Route::get('/api/drawings/{submission_no}', [CDCSController::class, 'getDrawingsBySubmission']);

    Route::post('/drawings', [DrawingController::class, 'index'])
    ->name('drawings.index');
    Route::post('/drawings/import', [DrawingController::class, 'import']);
    Route::get('/drawings/pdf-link/{dwgNo}', [DrawingController::class,'getPdfLink']);
    Route::post('/drawings/upload-dropbox',[DrawingController::class, 'uploadToDropbox']);

    Route::get('/drawings/export', [DrawingController::class, 'export'])
    ->name('drawings.export');
    
    Route::get('/RegisterDwg/Create', [DrawingController::class, 'create'])
    ->name('register-dwg.Create');

    Route::post('/RegisterDwg/Create', [DrawingController::class, 'store']);

    Route::get('/drawings', [DrawingController::class, 'index'])
    ->name('drawings');

    Route::post('/RegisterDwg', [DrawingController::class, 'registerIndex'])
    ->name('registerdwg.index');

    Route::post('/incoming/update/{id}', [CDCSController::class, 'update'])
    ->name('incoming.update');

    Route::post('/attachment/update/{id}', [CDCSController::class, 'updateAttachmentResponse'])
    ->name('attachment.update');

    Route::post('/outgoing/update/{id}', [CDCSController::class, 'updateOutgoing'])
    ->name('outgoing.update');

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
