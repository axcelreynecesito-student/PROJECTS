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
        Schema::create('sanctions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ticket_id')->constrained('tickets')->onDelete('cascade');
            $table->enum('type', ['Community Service', 'Suspension', 'Counseling']);
            $table->integer('required_hours')->nullable();
            $table->integer('hours_completed')->default(0);
            $table->date('start_date');
            $table->date('deadline_date');
            $table->enum('status', ['Ongoing', 'Completed', 'Failed'])->default('Ongoing');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sanctions');
    }
};
