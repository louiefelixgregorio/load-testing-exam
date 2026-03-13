#!/usr/bin/env python3
"""
Load Test Report Generator
Analyzes JMeter results and generates comprehensive reports.
"""

import json
import csv
import sys
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Any
import xml.etree.ElementTree as ET


class LoadTestAnalyzer:
    """Analyze JMeter load test results."""

    def __init__(self, results_file: str):
        """Initialize analyzer with results file."""
        self.results_file = Path(results_file)
        self.results = []
        self.parse_results()

    def parse_results(self):
        """Parse JMeter results file."""
        if self.results_file.suffix == '.jtl':
            if self.results_file.read_text().startswith('<'):
                self.parse_xml_results()
            else:
                self.parse_csv_results()
        elif self.results_file.suffix == '.csv':
            self.parse_csv_results()

    def parse_xml_results(self):
        """Parse XML format JMeter results."""
        try:
            tree = ET.parse(self.results_file)
            root = tree.getroot()
            
            for httpSample in root.findall('.//httpSample'):
                self.results.append({
                    'label': httpSample.get('lb'),
                    'response_time': int(httpSample.get('t', 0)),
                    'connect_time': int(httpSample.get('ct', 0)),
                    'response_code': httpSample.get('rc'),
                    'response_message': httpSample.get('rm'),
                    'success': httpSample.get('s') == 'true',
                    'timestamp': int(httpSample.get('ts', 0)),
                    'bytes': int(httpSample.get('by', 0)),
                })
        except Exception as e:
            print(f"Error parsing XML results: {e}", file=sys.stderr)

    def parse_csv_results(self):
        """Parse CSV format JMeter results."""
        try:
            with open(self.results_file, 'r') as f:
                reader = csv.DictReader(f)
                for row in reader:
                    self.results.append({
                        'label': row.get('label'),
                        'response_time': int(row.get('elapsed', 0)),
                        'connect_time': int(row.get('connect', 0)),
                        'response_code': row.get('responseCode'),
                        'response_message': row.get('responseMessage'),
                        'success': row.get('success', '').lower() == 'true',
                        'timestamp': int(row.get('timeStamp', 0)),
                        'bytes': int(row.get('bytes', 0)),
                    })
        except Exception as e:
            print(f"Error parsing CSV results: {e}", file=sys.stderr)

    def calculate_statistics(self) -> Dict[str, Any]:
        """Calculate comprehensive statistics."""
        if not self.results:
            return {}

        response_times = [r['response_time'] for r in self.results]
        successful = [r for r in self.results if r['success']]
        response_times.sort()
        n = len(response_times)

        return {
            'total_requests': len(self.results),
            'successful_requests': len(successful),
            'failed_requests': len(self.results) - len(successful),
            'success_rate': (len(successful) / len(self.results) * 100) if self.results else 0,
            'min_response_time': min(response_times) if response_times else 0,
            'max_response_time': max(response_times) if response_times else 0,
            'average_response_time': sum(response_times) / n if response_times else 0,
            'median_response_time': response_times[n // 2] if response_times else 0,
            'p95_response_time': response_times[int(n * 0.95)] if n > 0 else 0,
            'p99_response_time': response_times[int(n * 0.99)] if n > 0 else 0,
            'total_bytes': sum(r['bytes'] for r in self.results),
        }

    def generate_html_report(self, output_file: str = None):
        """Generate HTML report."""
        stats = self.calculate_statistics()
        
        if output_file is None:
            output_file = self.results_file.parent / 'report.html'

        html_content = f"""<!DOCTYPE html>
<html>
<head>
    <title>Load Test Report</title>
    <style>
        body {{ font-family: Arial, sans-serif; margin: 20px; }}
        h1 {{ color: #333; }}
        table {{ border-collapse: collapse; width: 100%; margin: 20px 0; }}
        th, td {{ border: 1px solid #ddd; padding: 12px; text-align: left; }}
        th {{ background-color: #4CAF50; color: white; }}
        tr:nth-child(even) {{ background-color: #f2f2f2; }}
        .success {{ color: green; font-weight: bold; }}
        .failure {{ color: red; font-weight: bold; }}
        .metric {{ font-weight: bold; }}
    </style>
</head>
<body>
    <h1>Load Test Report</h1>
    <p><strong>Generated:</strong> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
    <p><strong>Results File:</strong> {self.results_file}</p>

    <h2>Test Summary</h2>
    <table>
        <tr>
            <th>Metric</th>
            <th>Value</th>
        </tr>
        <tr>
            <td>Total Requests</td>
            <td><span class="metric">{stats.get('total_requests', 0)}</span></td>
        </tr>
        <tr>
            <td>Successful Requests</td>
            <td><span class="success">{stats.get('successful_requests', 0)}</span></td>
        </tr>
        <tr>
            <td>Failed Requests</td>
            <td><span class="failure">{stats.get('failed_requests', 0)}</span></td>
        </tr>
        <tr>
            <td>Success Rate</td>
            <td><span class="metric">{stats.get('success_rate', 0):.2f}%</span></td>
        </tr>
    </table>

    <h2>Response Time Statistics (ms)</h2>
    <table>
        <tr>
            <th>Statistic</th>
            <th>Value (ms)</th>
        </tr>
        <tr>
            <td>Average</td>
            <td>{stats.get('average_response_time', 0):.2f}</td>
        </tr>
        <tr>
            <td>Median (p50)</td>
            <td>{stats.get('median_response_time', 0):.2f}</td>
        </tr>
        <tr>
            <td>Min</td>
            <td>{stats.get('min_response_time', 0)}</td>
        </tr>
        <tr>
            <td>Max</td>
            <td>{stats.get('max_response_time', 0)}</td>
        </tr>
        <tr>
            <td>95th Percentile (p95)</td>
            <td>{stats.get('p95_response_time', 0):.2f}</td>
        </tr>
        <tr>
            <td>99th Percentile (p99)</td>
            <td>{stats.get('p99_response_time', 0):.2f}</td>
        </tr>
    </table>

    <h2>Additional Metrics</h2>
    <table>
        <tr>
            <th>Metric</th>
            <th>Value</th>
        </tr>
        <tr>
            <td>Total Bytes Received</td>
            <td>{stats.get('total_bytes', 0):,} bytes</td>
        </tr>
    </table>

    <h2>Response Code Distribution</h2>
    <table>
        <tr>
            <th>Response Code</th>
            <th>Count</th>
            <th>Percentage</th>
        </tr>
"""
        
        # Count response codes
        response_codes = {}
        for result in self.results:
            code = result.get('response_code', 'Unknown')
            response_codes[code] = response_codes.get(code, 0) + 1

        for code, count in sorted(response_codes.items()):
            percentage = (count / len(self.results) * 100) if self.results else 0
            html_content += f"""        <tr>
            <td>{code}</td>
            <td>{count}</td>
            <td>{percentage:.2f}%</td>
        </tr>
"""

        html_content += """    </table>
</body>
</html>
"""

        with open(output_file, 'w') as f:
            f.write(html_content)
        
        print(f"✓ HTML report generated: {output_file}")

    def generate_json_report(self, output_file: str = None) -> str:
        """Generate JSON report."""
        if output_file is None:
            output_file = self.results_file.parent / 'report.json'

        stats = self.calculate_statistics()
        report = {
            'timestamp': datetime.now().isoformat(),
            'results_file': str(self.results_file),
            'statistics': stats,
            'sample_count': len(self.results),
        }

        with open(output_file, 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"✓ JSON report generated: {output_file}")
        return json.dumps(report, indent=2)

    def print_summary(self):
        """Print summary to console."""
        stats = self.calculate_statistics()
        
        print("\n" + "="*60)
        print("LOAD TEST SUMMARY")
        print("="*60)
        print(f"Total Requests:      {stats.get('total_requests', 0)}")
        print(f"Successful:          {stats.get('successful_requests', 0)}")
        print(f"Failed:              {stats.get('failed_requests', 0)}")
        print(f"Success Rate:        {stats.get('success_rate', 0):.2f}%")
        print()
        print("RESPONSE TIME STATISTICS (ms)")
        print("-"*60)
        print(f"Average:             {stats.get('average_response_time', 0):.2f}")
        print(f"Median (p50):        {stats.get('median_response_time', 0):.2f}")
        print(f"Min:                 {stats.get('min_response_time', 0)}")
        print(f"Max:                 {stats.get('max_response_time', 0)}")
        print(f"95th Percentile:     {stats.get('p95_response_time', 0):.2f}")
        print(f"99th Percentile:     {stats.get('p99_response_time', 0):.2f}")
        print("="*60 + "\n")


def main():
    """Main entry point."""
    if len(sys.argv) < 2:
        print("Usage: python generate_report.py <results_file> [--html] [--json]")
        sys.exit(1)

    results_file = sys.argv[1]
    generate_html = '--html' in sys.argv or len(sys.argv) == 2
    generate_json = '--json' in sys.argv or len(sys.argv) == 2

    analyzer = LoadTestAnalyzer(results_file)
    analyzer.print_summary()

    if generate_html:
        analyzer.generate_html_report()
    
    if generate_json:
        analyzer.generate_json_report()


if __name__ == '__main__':
    main()
