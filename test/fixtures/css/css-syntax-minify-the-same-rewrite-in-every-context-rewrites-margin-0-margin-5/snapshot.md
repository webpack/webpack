## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,43] colon[43,44] dimension[44,47|44,45|45,47]integer semicolon[47,48] ident[48,59] colon[59,60] dimension[60,63|60,61|61,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="layer" name[1,6] block[11,65]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,64] block[14,64]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,23] name="margin" name[15,21] value[22,23]
        value: Number[22,23] value=0 integer value[22,23]
      declarations[1]: Declaration[24,47] name="margin-inline-start" name[24,43] value[44,47]
        value: Dimension[44,47] name="px" value=2 integer name[45,47] value[44,45]
      declarations[2]: Declaration[48,63] name="margin-left" name[48,59] value[60,63]
        value: Dimension[60,63] name="px" value=3 integer name[61,63] value[60,61]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
