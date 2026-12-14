"""Lance les tests JavaScript de la correction souple (shared/correction.js) si node est installé."""
import os
import shutil
import subprocess
import unittest

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class TestCorrection(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node absent")
    def test_cas(self):
        r = subprocess.run(["node", os.path.join("sources-test", "correction.test.js")], cwd=RACINE, capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
