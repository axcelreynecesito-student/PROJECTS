<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Violation extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'violation_type_id',
        'user_id',
        'location',
        'description',
        'status',
        'offense_count',
        'penalty_applied',
        'evidence_image_path',
        'remarks',
        'violation_date',
    ];

    protected function casts(): array
    {
        return [
            'violation_date' => 'datetime',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * Get the student who violated.
     */
    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    /**
     * Get the violation type.
     */
    public function violationType()
    {
        return $this->belongsTo(ViolationType::class);
    }

    /**
     * Get the guard (user) who issued the violation.
     */
    public function issuedBy()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Get the user who issued the violation.
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
