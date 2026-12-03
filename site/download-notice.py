"""Carry the repository attribution into published study archives."""
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent.parent
mode, name, prefix = sys.argv[1:]
source = root / name
published = root / "_site" / name
documents = {f"{prefix}{file}": (root / file).read_bytes()
             for file in ("LICENSE", "NOTICE")}

if mode == "add":
    with ZipFile(published, "a") as archive:
        for entry, data in documents.items():
            if entry in archive.namelist():
                if archive.read(entry) != data:
                    raise ValueError(f"{name}: existing {entry} differs from the source")
                continue
            info = ZipInfo(entry)
            info.compress_type = ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, data)
elif mode == "check":
    with ZipFile(published) as archive, ZipFile(source) as original:
        entries = [entry for entry in archive.namelist() if entry not in documents]
        if entries != [entry for entry in original.namelist() if entry not in documents]:
            raise ValueError(f"{name}: packaged file list changed")
        for entry in entries:
            if archive.read(entry) != original.read(entry):
                raise ValueError(f"{name}: packaged {entry} changed")
        for entry, data in documents.items():
            if archive.read(entry) != data:
                raise ValueError(f"{name}: incorrect {entry}")
else:
    raise ValueError(f"Unknown archive mode: {mode}")
