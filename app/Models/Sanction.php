<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sanction extends Model
{
    use HasFactory;

    protected $fillable = [
        'ticket_id',
        'type',
        'required_hours',
        'hours_completed',
        'start_date',
        'deadline_date',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'deadline_date' => 'date',
        ];
    }

    /**
     * Get the ticket that owns the sanction.
     */
    public function ticket()
    {
        return $this->belongsTo(Ticket::class);
    }
}
