# Compatibility entry point; canonical implementation is sync-components.py.
from pathlib import Path
import runpy
runpy.run_path(str(Path(__file__).with_name("sync-components.py")), run_name="__main__")
