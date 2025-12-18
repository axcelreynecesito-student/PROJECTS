<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Violation Notice</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
            line-height: 1.6;
        }
        .email-container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: bold;
        }
        .header p {
            margin: 5px 0 0 0;
            font-size: 14px;
            opacity: 0.9;
        }
        .alert-badge {
            background-color: #dc2626;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            display: inline-block;
            font-weight: bold;
            font-size: 12px;
            margin-top: 10px;
            text-transform: uppercase;
        }
        .content {
            padding: 30px;
        }
        .greeting {
            font-size: 18px;
            color: #1f2937;
            margin-bottom: 20px;
        }
        .info-card {
            background-color: #f9fafb;
            border-left: 4px solid #ea580c;
            padding: 20px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #e5e7eb;
        }
        .info-row:last-child {
            border-bottom: none;
        }
        .info-label {
            font-weight: 600;
            color: #6b7280;
            font-size: 14px;
        }
        .info-value {
            color: #1f2937;
            font-weight: 500;
            text-align: right;
            font-size: 14px;
        }
        .penalty-box {
            background-color: #fef2f2;
            border: 2px solid #fecaca;
            padding: 15px;
            border-radius: 6px;
            margin: 20px 0;
            text-align: center;
        }
        .penalty-label {
            font-size: 12px;
            color: #991b1b;
            text-transform: uppercase;
            font-weight: bold;
            letter-spacing: 0.5px;
        }
        .penalty-value {
            font-size: 18px;
            color: #dc2626;
            font-weight: bold;
            margin-top: 5px;
        }
        .remarks-box {
            background-color: #fffbeb;
            border-left: 4px solid #f59e0b;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .remarks-title {
            font-weight: bold;
            color: #92400e;
            margin-bottom: 10px;
            font-size: 14px;
        }
        .remarks-text {
            color: #78350f;
            font-size: 14px;
            white-space: pre-line;
            line-height: 1.6;
        }
        .next-steps {
            background-color: #eff6ff;
            padding: 20px;
            border-radius: 6px;
            margin: 20px 0;
        }
        .next-steps h3 {
            color: #1e40af;
            margin-top: 0;
            font-size: 16px;
        }
        .next-steps ul {
            margin: 10px 0;
            padding-left: 20px;
            color: #1e3a8a;
        }
        .next-steps li {
            margin: 8px 0;
            font-size: 14px;
        }
        .footer {
            background-color: #f9fafb;
            padding: 20px;
            text-align: center;
            border-top: 1px solid #e5e7eb;
        }
        .footer p {
            margin: 5px 0;
            color: #6b7280;
            font-size: 13px;
        }
        .footer a {
            color: #1e40af;
            text-decoration: none;
        }
        .divider {
            height: 1px;
            background-color: #e5e7eb;
            margin: 25px 0;
        }
        @media only screen and (max-width: 600px) {
            .email-container {
                margin: 10px;
            }
            .content {
                padding: 20px;
            }
            .info-row {
                flex-direction: column;
            }
            .info-value {
                text-align: left;
                margin-top: 5px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
        <div class="header">
            <h1>🏛️ Caraga State University</h1>
            <p>Office of Student Affairs and Services (OSAS)</p>
            <div class="alert-badge">⚠️ Violation Notice</div>
        </div>

        <!-- Content -->
        <div class="content">
            <p class="greeting">Dear <strong>{{ $ticket->student->first_name }} {{ $ticket->student->last_name }}</strong>,</p>
            
            <p style="color: #4b5563; font-size: 15px;">
                This is an official notice to inform you that a violation has been recorded in your student record. 
                Please review the details below carefully.
            </p>

            <!-- Violation Details Card -->
            <div class="info-card">
                <h3 style="margin-top: 0; color: #ea580c; font-size: 16px;">📋 Violation Details</h3>
                
                <div class="info-row">
                    <span class="info-label">Ticket ID:</span>
                    <span class="info-value">#{{ str_pad($ticket->id, 6, '0', STR_PAD_LEFT) }}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Student Number:</span>
                    <span class="info-value">{{ $ticket->student->student_number }}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Violation Type:</span>
                    <span class="info-value">{{ $ticket->violationType->name }}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Location:</span>
                    <span class="info-value">{{ $ticket->location }}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Date & Time:</span>
                    <span class="info-value">{{ $ticket->created_at->format('F d, Y - h:i A') }}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Offense Count:</span>
                    <span class="info-value">{{ $ticket->offense_count }}{{ $ticket->offense_count == 1 ? 'st' : ($ticket->offense_count == 2 ? 'nd' : 'rd') }} Offense</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Recorded By:</span>
                    <span class="info-value">{{ $ticket->user->name ?? 'Security Personnel' }}</span>
                </div>
            </div>

            <!-- Penalty Information -->
            <div class="penalty-box">
                <div class="penalty-label">Penalty Assigned</div>
                <div class="penalty-value">{{ $ticket->penalty_applied }}</div>
            </div>

            <!-- Remarks/Description -->
            @if($ticket->remarks)
            <div class="remarks-box">
                <div class="remarks-title">📝 Details & Remarks:</div>
                <div class="remarks-text">{{ $ticket->remarks }}</div>
            </div>
            @endif

            <div class="divider"></div>

            <!-- Next Steps -->
            <div class="next-steps">
                <h3>📌 What You Need to Do:</h3>
                <ul>
                    <li>Report to the <strong>Office of Student Affairs and Services (OSAS)</strong> within 3 working days.</li>
                    <li>Bring your <strong>student ID</strong> and this email notification.</li>
                    <li>You may file an appeal if you believe this violation was issued in error.</li>
                    <li>Failure to comply may result in additional penalties or holds on your account.</li>
                </ul>
            </div>

            <p style="color: #4b5563; font-size: 14px; margin-top: 25px;">
                If you have any questions or concerns, please contact the OSAS office immediately.
            </p>

            <p style="color: #6b7280; font-size: 13px; margin-top: 20px;">
                <strong>Note:</strong> This is an automated notification. Please do not reply to this email.
            </p>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p><strong>Caraga State University</strong></p>
            <p>Office of Student Affairs and Services</p>
            <p>Carig Sur, Tuguegarao City, Cagayan 3500</p>
            <p>📞 Contact: (078) 844-xxxx | 📧 osas@csu.edu.ph</p>
            <p style="margin-top: 15px; font-size: 12px;">
                © {{ date('Y') }} Caraga State University. All rights reserved.
            </p>
        </div>
    </div>
</body>
</html>
