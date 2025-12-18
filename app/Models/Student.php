<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_number',
        'first_name',
        'last_name',
        'email',
        'phone_number',
        'college_id',
        'year_level',
        'qr_code_data',
    ];

    /**
     * Get the college that owns the student.
     */
    public function college()
    {
        return $this->belongsTo(College::class);
    }

    /**
     * Get the tickets for the student.
     */
    public function tickets()
    {
        return $this->hasMany(Ticket::class);
    }

    /**
     * Get the violations for the student.
     */
    public function violations()
    {
        return $this->hasMany(Violation::class);
    }
}
