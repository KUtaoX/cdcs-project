<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('user_permissions', function (Blueprint $table) {
            $table->boolean('admin')->default(false)->after('can_delete');
            $table->boolean('user')->default(false)->after('admin');
            $table->boolean('insider')->default(false)->after('user');
            $table->boolean('outsider')->default(false)->after('insider');
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_permissions', function (Blueprint $table) {
            $table->dropColumn(['admin', 'user', 'insider', 'outsider']);
        });
    }
};
