<<<<<<< HEAD
# loadtesting-exam
=======
# JMeter MCP Server

A Model Context Protocol (MCP) server for managing, running, and analyzing JMeter test plans locally.

## Features

- **Run JMeter Tests**: Execute JMeter test plans with configurable parameters (threads, ramp-up time, duration)
- **Analyze Results**: Parse and analyze JMeter test results with statistics (average response time, success rate, p95/p99 percentiles)
- **List Test Plans**: Discover available JMeter test plans (.jmx files) in your workspace
- **Configuration Info**: View JMeter and Java configuration details

## Prerequisites

- Python 3.10+
- JMeter installed and `JMETER_HOME` environment variable set (or `jmeter` in PATH)
- Java installed and `JAVA_HOME` environment variable set

## Installation

1. Clone or download this project
2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Configuration

### Environment Variables

Set these environment variables to configure the server:

- `JMETER_HOME`: Path to JMeter installation directory
- `JAVA_HOME`: Path to Java installation directory

Example on Windows:
```
set JMETER_HOME=C:\apache-jmeter-5.6
set JAVA_HOME=C:\Program Files\Java\jdk-21
```

Example on Linux/Mac:
```
export JMETER_HOME=/opt/apache-jmeter-5.6
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk
```

### MCP Configuration

To use this server with Claude or other MCP clients, add it to your `mcp.json` configuration:

```json
{
  "servers": {
    "jmeter": {
      "type": "stdio",
      "command": "python",
      "args": ["-m", "src.server"]
    }
  }
}
```

## Running the Server

### Direct execution:
```bash
python src/server.py
```

### Via MCP:
The server will be started automatically by your MCP client (Claude, etc.)

## Available Tools

### 1. run_jmeter_test
Run a JMeter test plan and get execution results.

**Parameters:**
- `test_plan_path` (required): Path to the JMeter test plan (.jmx file)
- `results_file` (required): Path where to save results
- `thread_count` (optional, default: 1): Number of threads
- `ramp_time` (optional, default: 1): Ramp-up time in seconds
- `duration` (optional, default: 60): Test duration in seconds

### 2. analyze_results
Analyze JMeter test results and provide statistics.

**Parameters:**
- `results_file` (required): Path to the results file (JSON or CSV format)

### 3. list_test_plans
List available JMeter test plans in a directory.

**Parameters:**
- `directory` (required): Directory to search for .jmx files

### 4. get_jmeter_config
Get JMeter configuration and path information.

**Parameters:**
- None

## Usage Examples

### Example 1: List test plans
```
Tool: list_test_plans
Parameters: {"directory": "."}
```

### Example 2: Run a test
```
Tool: run_jmeter_test
Parameters: {
  "test_plan_path": "tests/api_test.jmx",
  "results_file": "results/test_results.json",
  "thread_count": 10,
  "ramp_time": 5,
  "duration": 120
}
```

### Example 3: Analyze results
```
Tool: analyze_results
Parameters: {"results_file": "results/test_results.json"}
```

## Project Structure

```
loadexam/
├── src/
│   ├── server.py          # Main MCP server
│   └── jmeter_tools.py    # JMeter utilities (for future expansion)
├── .vscode/
│   └── mcp.json           # MCP server configuration
├── .github/
│   └── copilot-instructions.md  # Custom instructions
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

## Debugging

### 1. Check JMeter Installation
```bash
jmeter --version
```

### 2. Verify Java Setup
```bash
java -version
```

### 3. Check Server Logs
The server writes logs to `results/*.log` files when running tests.

### 4. Debug Mode
Set debug environment variable:
```bash
set DEBUG=1
python src/server.py
```

## Troubleshooting

### "JMeter not found"
- Ensure JMeter is installed
- Set `JMETER_HOME` environment variable
- Add JMeter bin directory to PATH

### "Test plan not found"
- Verify the `.jmx` file path is correct
- Use absolute paths when possible
- Check file permissions

### "Java not found"
- Ensure Java is installed
- Set `JAVA_HOME` environment variable
- Run `java -version` to verify

## License

MIT

## Documentation References

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Python MCP SDK](https://github.com/modelcontextprotocol/python-sdk)
- [JMeter Documentation](https://jmeter.apache.org/usermanual/index.html)
- [JMeter Command Line](https://jmeter.apache.org/usermanual/get-started/index.html#running)
>>>>>>> (Load Testing Exam - Final Results)
