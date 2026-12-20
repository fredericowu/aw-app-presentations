"""Runs the UI cache unit tests (ui/tests/*.test.mjs, plain ``node --test``)
as part of the Python suite so CI exercises them without a separate job."""
import shutil
import subprocess
from pathlib import Path

import pytest

UI = Path(__file__).resolve().parents[1] / "ui"


@pytest.mark.skipif(shutil.which("node") is None, reason="node not installed")
def test_ui_cache_node_tests():
    proc = subprocess.run(["node", "--test", "tests/cache.test.mjs"], cwd=UI, capture_output=True, text=True, timeout=120)
    assert proc.returncode == 0, proc.stdout[-2000:] + proc.stderr[-1000:]
