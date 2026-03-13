# Load Testing Configuration
# Student ID: 22000909000

## Configuration Calculation

### Student ID Analysis
- Full ID: 22000909000
- Last 2 digits: 00
- Last digit: 0

### Derived Parameters
- **Virtual Users** = (0 × 2) + 50 = **50 users**
- **Ramp-up Time** = (0 × 5) = **0 seconds**

## Load Test Configuration

### Thread Group Settings
- **Number of Threads (Virtual Users):** 50
- **Ramp-up Time (seconds):** 0
- **Loop Count:** 5
- **Total Requests:** 250 (50 users × 5 iterations)

### Target Endpoint
- **Protocol:** HTTPS
- **Domain:** httpbin.org
- **Path:** /get
- **Method:** HTTP GET
- **Parameters:** user=${username} (from CSV data)

### Test Assertion
- Response Code: 200 (Success)

### Result Collection
- Aggregate Report: `results/aggregate_report.jtl`
- Detailed Results: `results/test_results.jtl`
- HTML Report: `results/html_report/`

## Test Data

### CSV File Location
`test_data/test_users.csv`

### Data Security Measures
- ✓ All email addresses anonymized (test.user.XX@testdomain.com)
- ✓ Generic synthetic names (no real personal data)
- ✓ Standard password for testing only
- ✓ Synthetic departments for demographic distribution
- ✓ 15 unique test user records (exceeds minimum requirement)

### Data Fields
1. userid - Unique identifier (USR001-USR015)
2. username - Username for authentication
3. email - Anonymized test email
4. password - Test password
5. firstname - Synthetic first name
6. lastname - Synthetic last name
7. department - Business department assignment

## Running the Test

### Locally
```bash
# Install JMeter
jmeter -n -t test_plans/LoadTest_50Users_0RampUp.jmx \
  -l results/test_results.jtl \
  -j results/jmeter.log \
  -e -o results/html_report
```

### Via GitHub Actions
Automatic triggers:
- Push to main/develop branches
- Pull requests to main
- Daily schedule (2 AM UTC)
- Manual workflow dispatch

## Expected Test Results

### Performance Expectations
- **Concurrency Level:** 50 simultaneous users
- **Total Requests:** 250
- **Target Response Time:** < 1000ms (typical for httpbin.org)
- **Expected Success Rate:** 95%+ (dependent on network conditions)

### Metrics Tracked
- Response times (min, max, average)
- Percentiles (p95, p99)
- Success/failure rates
- Throughput
- Error logs

## Security & Compliance

### Data Protection
✓ No Personal Identifiable Information (PII) in test data
✓ Synthetic test domain (@testdomain.com)
✓ Generic test names (no real individuals)
✓ Compliant with GDPR/CCPA for test environments

### Access Control
- Test data stored in version control (acceptable for synthetic data)
- GitHub Actions secrets not required for this test
- Results stored as build artifacts (30-day retention)

## Troubleshooting

### Common Issues

1. **JMeter Not Found**
   ```bash
   # Install JMeter
   sudo apt-get install jmeter
   ```

2. **CSV File Not Found**
   - Ensure `test_data/test_users.csv` exists
   - Check file path in JMX configuration

3. **Connection Errors**
   - Verify target endpoint is accessible
   - Check firewall/proxy settings
   - Ensure internet connectivity

## Notes

- Test plan uses httpbin.org as the target (public echo service)
- Modify the domain/path in LoadTest_50Users_0RampUp.jmx for testing different endpoints
- All test data is synthetic and suitable for CI/CD automation
- Results are automatically generated in HTML format after each run
