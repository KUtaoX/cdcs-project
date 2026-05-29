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
        Schema::create('dwg_outgoing', function (Blueprint $table) {
            $table->id();
            $table->string('RegisterID')->nullable();
            $table->date('IssuedDate')->nullable();
            $table->string('From')->nullable();
            $table->string('To')->nullable();
            $table->string('Subject')->nullable();
            $table->string('Status')->nullable();
            $table->string('Refer_to')->nullable();
            $table->string('Responde_to')->nullable();
            $table->string('Responded_by')->nullable();
            $table->string('Document_code')->nullable();
            $table->string('Transmittal_no')->nullable();
            $table->string('Inform_to')->nullable();
            $table->text('Remark')->nullable();
            $table->string('Doc_Register')->nullable();
            $table->string('Doc_Category')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dwg_outgoing');
    }
};
