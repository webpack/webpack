## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,62] colon[62,63] dimension[63,66|63,64|64,66]integer semicolon[66,67] ident[67,78] colon[78,79] dimension[79,82|79,80|80,82]integer right-curly-bracket[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: AtRule[0,84] name="container" name[1,10] block[30,84]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,83] block[33,83]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,42] name="margin" name[34,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
      declarations[1]: Declaration[43,66] name="margin-inline-start" name[43,62] value[63,66]
        value: Dimension[63,66] name="px" value=2 integer name[64,66] value[63,64]
      declarations[2]: Declaration[67,82] name="margin-left" name[67,78] value[79,82]
        value: Dimension[79,82] name="px" value=3 integer name[80,82] value[79,80]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
