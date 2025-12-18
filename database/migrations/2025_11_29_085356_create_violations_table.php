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
        Schema::create('violations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade'); // Who violated
            $table->foreignId('violation_type_id')->nullable()->constrained('violation_types')->onDelete('set null'); // Type of violation
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // Guard who issued
            $table->string('location'); // Where the violation occurred
            $table->text('description')->nullable(); // Custom violation description or additional details
            $table->enum('status', ['Pending', 'Under Review', 'Resolved', 'Appealed'])->default('Pending');
            $table->integer('offense_count')->default(1); // How many times this student has this violation
            $table->string('penalty_applied')->nullable(); // Penalty that was applied
            $table->string('evidence_image_path')->nullable(); // Evidence photo if any
            $table->text('remarks')->nullable(); // Additional remarks/notes
            $table->timestamp('violation_date')->useCurrent(); // When the violation occurred
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('violations');
    }
};
