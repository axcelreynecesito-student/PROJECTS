# Testing Guide

## Manual Testing Procedures

### 1. QR Scanner Testing

#### Test Camera Activation
1. Navigate to Scanner page
2. Click "Start QR Scan" button
3. **Expected**: Browser requests camera permission
4. Grant permission
5. **Expected**: Camera preview appears in scanner window
6. **Result**: ✅ Pass / ❌ Fail

#### Test QR Code Scanning
1. Open scanner
2. Display a QR code with student ID
3. Point camera at QR code
4. **Expected**: Scanner reads code and closes automatically
5. **Expected**: Student data loads from API
6. **Result**: ✅ Pass / ❌ Fail

#### Test Scanner Error Handling
1. Open scanner
2. Deny camera permission
3. **Expected**: Error message displays with instructions
4. Click "Check Permissions Manually"
5. **Expected**: Guidance provided
6. **Result**: ✅ Pass / ❌ Fail

#### Test Scanner Close
1. Open scanner
2. Click X button
3. **Expected**: Scanner closes without errors
4. **Result**: ✅ Pass / ❌ Fail

---

### 2. Manual Student Lookup Testing

#### Test Valid Student ID
1. Enter valid student ID in manual input field
2. Click Continue
3. **Expected**: Loading state shows
4. **Expected**: Student data loads successfully
5. **Expected**: Proceeds to violation form
6. **Result**: ✅ Pass / ❌ Fail

#### Test Invalid Student ID
1. Enter non-existent student ID
2. Click Continue
3. **Expected**: Error message displays
4. **Expected**: Stays on scan page
5. **Result**: ✅ Pass / ❌ Fail

#### Test Empty Input
1. Leave input field empty
2. Click Continue
3. **Expected**: Button is disabled or shows validation
4. **Result**: ✅ Pass / ❌ Fail

---

### 3. Violation Form Testing

#### Test Form Validation
1. Complete student lookup
2. Try submitting empty form
3. **Expected**: Validation errors display
4. **Result**: ✅ Pass / ❌ Fail

#### Test Required Fields
1. Fill only violation type
2. Try to submit
3. **Expected**: Form shows which fields are required
4. Fill description and location
5. **Expected**: Form submits successfully
6. **Result**: ✅ Pass / ❌ Fail

#### Test Violation Type Selection
1. Click violation type dropdown
2. **Expected**: Loads violation types from database
3. Select a violation type
4. **Expected**: Selection works correctly
5. **Result**: ✅ Pass / ❌ Fail

#### Test Description Input
1. Enter violation description
2. **Expected**: Text input works, allows multiline
3. Enter very long text
4. **Expected**: Handles long text appropriately
5. **Result**: ✅ Pass / ❌ Fail

#### Test Location Input
1. Enter location
2. **Expected**: Input accepts text
3. Test special characters
4. **Expected**: Handles special characters
5. **Result**: ✅ Pass / ❌ Fail

#### Test Date/Time Input
1. Check default date/time
2. **Expected**: Shows current date/time
3. Change date/time
4. **Expected**: Accepts changes
5. **Result**: ✅ Pass / ❌ Fail

---

### 4. Violation Submission Testing

#### Test Successful Submission
1. Fill complete form with valid data
2. Click "Record Violation"
3. **Expected**: Loading state shows
4. **Expected**: API call succeeds
5. **Expected**: Success screen appears
6. **Expected**: Correct data displays in summary
7. **Result**: ✅ Pass / ❌ Fail

#### Test Network Error Handling
1. Disconnect network
2. Try to submit form
3. **Expected**: Error message displays
4. Reconnect network
5. Try again
6. **Expected**: Submission succeeds
7. **Result**: ✅ Pass / ❌ Fail

#### Test Cancel Button
1. Fill form partially
2. Click Cancel
3. **Expected**: Returns to scan page
4. **Expected**: Form data is cleared
5. **Result**: ✅ Pass / ❌ Fail

---

### 5. Success Screen Testing

#### Test Success Display
1. Successfully submit violation
2. **Expected**: Success icon animates
3. **Expected**: Violation summary shows correct data
4. **Result**: ✅ Pass / ❌ Fail

#### Test "Go to Dashboard" Button
1. Click "Go to Dashboard"
2. **Expected**: Navigates to dashboard
3. **Expected**: New violation appears in list
4. **Result**: ✅ Pass / ❌ Fail

#### Test "Record Another" Button
1. Click "Record Another Violation"
2. **Expected**: Returns to scan page
3. **Expected**: All fields reset
4. **Result**: ✅ Pass / ❌ Fail

---

### 6. API Integration Testing

#### Test Student API
```bash
# Test valid student
curl http://127.0.0.1:8000/api/students/23-1025

# Expected: JSON with student data
# Result: ✅ Pass / ❌ Fail
```

#### Test Violations API
```bash
# Get violation types
curl http://127.0.0.1:8000/api/violations

# Expected: Array of violation types
# Result: ✅ Pass / ❌ Fail
```

#### Test Ticket Creation API
```bash
curl -X POST http://127.0.0.1:8000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "student_id_number": "23-1025",
    "violation_type_id": 1,
    "location": "Test Location",
    "remarks": "Test violation"
  }'

# Expected: Success response with ticket data
# Result: ✅ Pass / ❌ Fail
```

---

### 7. Responsive Design Testing

#### Test Mobile View
1. Open app in mobile browser or DevTools mobile view
2. Test scanner on mobile
3. Test form inputs on mobile
4. **Expected**: All elements are usable on mobile
5. **Result**: ✅ Pass / ❌ Fail

#### Test Tablet View
1. Open app in tablet view
2. Test all features
3. **Expected**: Layout adapts appropriately
4. **Result**: ✅ Pass / ❌ Fail

#### Test Desktop View
1. Test on various desktop screen sizes
2. **Expected**: Layout is optimal at all sizes
3. **Result**: ✅ Pass / ❌ Fail

---

### 8. Browser Compatibility Testing

#### Chrome
- [ ] Scanner works
- [ ] Camera permissions work
- [ ] Forms submit correctly
- [ ] Animations work
- **Result**: ✅ Pass / ❌ Fail

#### Firefox
- [ ] Scanner works
- [ ] Camera permissions work
- [ ] Forms submit correctly
- [ ] Animations work
- **Result**: ✅ Pass / ❌ Fail

#### Edge
- [ ] Scanner works
- [ ] Camera permissions work
- [ ] Forms submit correctly
- [ ] Animations work
- **Result**: ✅ Pass / ❌ Fail

#### Safari (if available)
- [ ] Scanner works
- [ ] Camera permissions work
- [ ] Forms submit correctly
- [ ] Animations work
- **Result**: ✅ Pass / ❌ Fail

---

### 9. Performance Testing

#### Load Time Testing
1. Open app with network throttling (Slow 3G)
2. **Expected**: App loads within reasonable time
3. Test scanner loading
4. **Expected**: Camera activates promptly
5. **Result**: ✅ Pass / ❌ Fail

#### API Response Time
1. Monitor network tab during API calls
2. **Expected**: Responses under 1 second
3. **Result**: ✅ Pass / ❌ Fail

---

### 10. Security Testing

#### Test CORS
1. Try accessing API from different origin
2. **Expected**: CORS headers allow or block appropriately
3. **Result**: ✅ Pass / ❌ Fail

#### Test Input Sanitization
1. Enter SQL injection attempts in forms
2. **Expected**: Input is sanitized
3. Test XSS attempts
4. **Expected**: Scripts don't execute
5. **Result**: ✅ Pass / ❌ Fail

---

### 11. Error Recovery Testing

#### Test Network Recovery
1. Start submission
2. Disconnect network mid-request
3. **Expected**: Error message appears
4. Reconnect network
5. **Expected**: User can retry
6. **Result**: ✅ Pass / ❌ Fail

#### Test Browser Refresh
1. Fill form partially
2. Refresh page
3. **Expected**: Form resets (data loss expected)
4. **Result**: ✅ Pass / ❌ Fail

---

### 12. Integration Flow Testing

#### Complete End-to-End Flow
1. Start at home page
2. Navigate to scanner
3. Scan QR code or enter ID manually
4. Verify student data loads
5. Fill violation form completely
6. Submit violation
7. View success screen
8. Navigate to dashboard
9. Verify violation appears in list
10. **Expected**: Entire flow works smoothly
11. **Result**: ✅ Pass / ❌ Fail

---

## Test Data

### Valid Student IDs
- Check your database `students` table for valid IDs
- Example format: `23-1025`, `22-3456`, etc.

### Violation Types
- Loaded from database `violation_types` table
- Should include various categories: minor, major, grave

### Test Locations
- "CCIS Building - Room 304"
- "Library - Study Area"
- "Gymnasium"
- "Cafeteria"
- "Admin Building"

---

## Debugging Tips

### Check Browser Console
- Open DevTools (F12)
- Check Console tab for errors
- Check Network tab for API calls

### Check API Responses
- Look at Response body in Network tab
- Verify status codes (200 = success, 404 = not found, etc.)

### Check Laravel Logs
```bash
tail -f storage/logs/laravel.log
```

### Test API Directly
Use Postman or curl to test endpoints independently

---

## Bug Reporting Template

```
**Bug Title**: [Short description]

**Steps to Reproduce**:
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior**: 
[What should happen]

**Actual Behavior**: 
[What actually happened]

**Browser**: [Chrome/Firefox/Safari/Edge]
**Device**: [Desktop/Mobile/Tablet]
**Screenshot**: [If applicable]
**Console Errors**: [Copy from browser console]
```

---

## Testing Checklist Summary

- [ ] QR Scanner activation
- [ ] Camera permissions
- [ ] QR code reading
- [ ] Manual student lookup
- [ ] Form validation
- [ ] Violation submission
- [ ] Success screen
- [ ] API integration
- [ ] Error handling
- [ ] Mobile responsiveness
- [ ] Browser compatibility
- [ ] Performance
- [ ] Security
- [ ] End-to-end flow

---

## Automated Testing (Future Enhancement)

### Unit Tests (React Components)
- Test individual components in isolation
- Mock API calls
- Test user interactions

### Integration Tests
- Test component interactions
- Test API integration
- Test state management

### E2E Tests (Playwright/Cypress)
- Test complete user flows
- Test across different browsers
- Test mobile views

---

**Note**: Always test in both development and production-like environments before deploying to production.
