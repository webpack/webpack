## tokenizes: tokens

```
length 1690311, sha256 341b49402b586a93
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,11] semicolon[11,12] ident[12,18] colon[18,19] ident[19,21] semicolon[21,22] ident[22,28] colon[28,29] ident[29,31] semicolon[31,32] id
…
colon[268870,268871] ident[268871,268877] semicolon[268877,268878] ident[268878,268884] colon[268884,268885] ident[268885,268891] semicolon[268891,268892] right-curly-bracket[268892,268893] end=268893
```

## parses: tree

```
length 3028113, sha256 f94223ecab3c11e3
Stylesheet[0,268893]
  rules: QualifiedRule[0,268893] block[1,268893]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="pppppp" name[2,8] value[9,11]
      value: Ident[9,
…
  value: Ident[268871,268877] value="x19998"
    declarations[19999]: Declaration[268878,268891] name="pppppp" name[268878,268884] value[268885,268891]
      value: Ident[268885,268891] value="x19999"
```

## prints {"mode":"beautify"}: code

```
length 348895, sha256 3985eb74bc48477c
a {
  pppppp: x0;
  pppppp: x1;
  pppppp: x2;
  pppppp: x3;
  pppppp: x4;
  pppppp: x5;
  pppppp: x6;
  pppppp: x7;
  pppppp: x8;
  pppppp: x9;
  pppppp: x10;
  pppppp: x11;
  pppppp: x12;
  pppppp: x
…

  pppppp: x19989;
  pppppp: x19990;
  pppppp: x19991;
  pppppp: x19992;
  pppppp: x19993;
  pppppp: x19994;
  pppppp: x19995;
  pppppp: x19996;
  pppppp: x19997;
  pppppp: x19998;
  pppppp: x19999;
}
```

## prints {"mode":"minify"}: code

```
length 268892, sha256 04c5e55bae88b6f9
a{pppppp:x0;pppppp:x1;pppppp:x2;pppppp:x3;pppppp:x4;pppppp:x5;pppppp:x6;pppppp:x7;pppppp:x8;pppppp:x9;pppppp:x10;pppppp:x11;pppppp:x12;pppppp:x13;pppppp:x14;pppppp:x15;pppppp:x16;pppppp:x17;pppppp:x18
…
985;pppppp:x19986;pppppp:x19987;pppppp:x19988;pppppp:x19989;pppppp:x19990;pppppp:x19991;pppppp:x19992;pppppp:x19993;pppppp:x19994;pppppp:x19995;pppppp:x19996;pppppp:x19997;pppppp:x19998;pppppp:x19999}
```

## prints {"mode":"copy"}: code

```
length 268893, sha256 db86e6241bbf0fb0
a{pppppp:x0;pppppp:x1;pppppp:x2;pppppp:x3;pppppp:x4;pppppp:x5;pppppp:x6;pppppp:x7;pppppp:x8;pppppp:x9;pppppp:x10;pppppp:x11;pppppp:x12;pppppp:x13;pppppp:x14;pppppp:x15;pppppp:x16;pppppp:x17;pppppp:x18
…
85;pppppp:x19986;pppppp:x19987;pppppp:x19988;pppppp:x19989;pppppp:x19990;pppppp:x19991;pppppp:x19992;pppppp:x19993;pppppp:x19994;pppppp:x19995;pppppp:x19996;pppppp:x19997;pppppp:x19998;pppppp:x19999;}
```
