"""Offline framing/checksum examples; no serial access or command sender."""
import json
from pathlib import Path
from functools import reduce
from operator import xor

def crc8(data):
    c = 0
    for v in data:
        c ^= v
        for _ in range(8):
            c = (c >> 1) ^ (0x8C if c & 1 else 0)
    return c

def crc16_ccitt(data):
    c = 0
    for v in data:
        c ^= v << 8
        for _ in range(8):
            c = ((c << 1) ^ (0x1021 if c & 0x8000 else 0)) & 0xFFFF
    return c

def aux_sum(data):
    if len(data) % 2:
        data += b'\x00'
    total = sum(int.from_bytes(data[i:i+2], 'big') for i in range(0,len(data),2))
    while total >> 16:
        total = (total & 0xFFFF) + (total >> 16)
    return (~total) & 0xFFFF

def validate(kind, b):
    if kind == 'midea':
        return (len(b) >= 12 and b[0] == 0xAA and b[2] == 0xAC
                and len(b) == b[1] + 1 and crc8(b[10:-2]) == b[-2]
                and sum(b[1:]) % 256 == 0)
    if kind == 'tcl':
        return len(b) >= 6 and b[0] == 0xBB and len(b) == b[4]+6 and reduce(xor,b,0)==0
    if kind == 'aux':
        return len(b) >= 10 and b[:2] == b'\xbb\x00' and len(b)==b[6]+10 and aux_sum(b[:-2])==int.from_bytes(b[-2:],'big')
    if kind == 'hisense-logical':
        return len(b)>=10 and b[:2]==b'\xf4\xf5' and b[-2:]==b'\xf4\xfb' and len(b)==b[4]+9 and sum(b[2:-4])%65536==int.from_bytes(b[-4:-2],'big')
    if kind == 'rusclimate':
        return len(b)>=4 and b[0]==0xAA and len(b)==b[1]+2 and sum(b[:-1])%256==b[-1]
    if kind == 'tuya':
        return len(b)>=7 and b[:2]==b'\x55\xaa' and len(b)==int.from_bytes(b[4:6],'big')+7 and sum(b[:-1])%256==b[-1]
    if kind == 'gree':
        return len(b)>=4 and b[:2]==b'\x7e\x7e' and len(b)==b[2]+3 and sum(b[2:-1])%256==b[-1]
    raise ValueError(kind)

def main():
    cases=json.loads(Path(__file__).with_name('vectors.json').read_text(encoding='utf-8'))
    checks=0
    for case in cases:
        frame=bytes.fromhex(case['hex'])
        assert validate(case['protocol'],frame),case['id']
        damaged=bytearray(frame); damaged[-1]^=1
        assert not validate(case['protocol'],bytes(damaged)),case['id']+' checksum'
        assert not validate(case['protocol'],frame[:-1]),case['id']+' truncated'
        checks+=3
    assert crc16_ccitt(b'123456789')==0x31C3
    checks+=1
    print(f'{checks} checks passed ({len(cases)} fixtures and CRC16 reference)')

if __name__=='__main__':
    main()
