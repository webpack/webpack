## tokenizes: tokens

```
num[0,22]=1152921504606847000 ;[22,23] num[24,107]=18446744073709552000 ;[107,108] num[109,147]=8.898608954481258e+25 ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: Literal[0,22] value=1152921504606847000 raw="0x1_0000_0000_0000_081"
  body[1]: ExpressionStatement[24,108]
    expression: Literal[24,107] value=18446744073709552000 raw="0b1_0000_0000_0000_0000_0000_0000_0000_0000_0000_0000_0000_0000_0000_1000_0000_0001"
  body[2]: ExpressionStatement[109,148]
    expression: Literal[109,147] value=8.898608954481258e+25 raw="0o4_4633_4231_2214_6446_5553_0205_3161"
```

## prints {"mode":"beautify"}: code

```
0x1000000000000000;
0x10000000000000000;
8898608954481258e10;
```

## prints {"mode":"minify"}: code

```
0x1000000000000000;0x10000000000000000;8898608954481258e10;
```
