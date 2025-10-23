<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Task extends Model
{
    /** @use HasFactory<\Database\Factories\TaskFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'due_date' => 'datetime',
        ];
    }

    public function project():BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function assignedUser():BelongsTo {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }

    public function createdBy():belongsTo {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy():belongsTo {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
