<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'violation_type_id',
        'user_id',
        'location',
        'offense_count',
        'penalty_applied',
        'evidence_image_path',
        'status',
        'remarks',
    ];

    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * Get the student that owns the ticket.
     */
    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    /**
     * Get the violation type for the ticket.
     */
    public function violationType()
    {
        return $this->belongsTo(ViolationType::class);
    }

    /**
     * Get the user (guard) who issued the ticket.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the sanction for the ticket.
     */
    public function sanction()
    {
        return $this->hasOne(Sanction::class);
    }

    /**
     * Get the appeal for the ticket.
     */
    public function appeal()
    {
        return $this->hasOne(Appeal::class);
    }
}
