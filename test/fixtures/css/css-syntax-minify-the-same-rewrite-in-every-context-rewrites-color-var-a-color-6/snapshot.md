## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] function[40,44|40,43] ident[44,47] right-parenthesis[47,48] semicolon[48,49] ident[49,54] colon[54,55] function[55,59|55,58] ident[59,62] right-parenthesis[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="container" name[1,10] block[30,65]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,64] block[33,64]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,48] name="color" name[34,39] value[40,48]
        value: Function[40,48] name="var" name[40,43]
          value: Ident[44,47] value="--a"
      declarations[1]: Declaration[49,63] name="color" name[49,54] value[55,63]
        value: Function[55,63] name="var" name[55,58]
          value: Ident[59,62] value="--b"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{color:var(--a);color:var(--b)}}
```
