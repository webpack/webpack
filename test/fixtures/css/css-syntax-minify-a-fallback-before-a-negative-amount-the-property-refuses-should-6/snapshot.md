## tokenizes: tokens

```
length 2508, sha256 d39c635b586bbbb6
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] ident[17,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,28] colon[28,2
…
 semicolon[284,285] ident[285,290] colon[290,291] number[291,293]integer semicolon[293,294] ident[294,303] colon[303,304] dimension[304,308|304,306|306,308]integer right-curly-bracket[308,309] end=309
```

## parses: tree

```
length 5110, sha256 d4b61da923c6804e
Stylesheet[0,309]
  rules: QualifiedRule[0,309] block[1,309]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="font-size" name[2,11] value[12,16]
      value: Dimension[12
…
 integer value[291,293]
    declarations[34]: Declaration[294,308] name="font-size" name[294,303] value[304,308]
      value: Dimension[304,308] name="px" value=-1 integer name[306,308] value[304,306]
```

## prints {"mode":"beautify"}: code

```
length 452, sha256 ecb4cc5196a9784d
a {
  font-size: 12px;
  --p0: 0;
  --p1: 1;
  --p2: 2;
  --p3: 3;
  --p4: 4;
  --p5: 5;
  --p6: 6;
  --p7: 7;
  --p8: 8;
  --p9: 9;
  --p10: 10;
  --p11: 11;
  --p12: 12;
  --p13: 13;
  --p14: 14;
  
…
--p19: 19;
  --p20: 20;
  --p21: 21;
  --p22: 22;
  --p23: 23;
  --p24: 24;
  --p25: 25;
  --p26: 26;
  --p27: 27;
  --p28: 28;
  --p29: 29;
  --p30: 30;
  --p31: 31;
  --p32: 32;
  font-size: -1px;
}
```

## prints {"mode":"minify"}: code

```
a{--p0:0;--p1:1;--p2:2;--p3:3;--p4:4;--p5:5;--p6:6;--p7:7;--p8:8;--p9:9;--p10:10;--p11:11;--p12:12;--p13:13;--p14:14;--p15:15;--p16:16;--p17:17;--p18:18;--p19:19;--p20:20;--p21:21;--p22:22;--p23:23;--p24:24;--p25:25;--p26:26;--p27:27;--p28:28;--p29:29;--p30:30;--p31:31;--p32:32;font-size:12px;font-size:-1px}
```

## prints {"mode":"copy"}: code

```
a{font-size:12px;--p0:0;--p1:1;--p2:2;--p3:3;--p4:4;--p5:5;--p6:6;--p7:7;--p8:8;--p9:9;--p10:10;--p11:11;--p12:12;--p13:13;--p14:14;--p15:15;--p16:16;--p17:17;--p18:18;--p19:19;--p20:20;--p21:21;--p22:22;--p23:23;--p24:24;--p25:25;--p26:26;--p27:27;--p28:28;--p29:29;--p30:30;--p31:31;--p32:32;font-size:-1px}
```
