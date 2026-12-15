## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,54|44,53] dimension[54,57|54,55|55,57]integer comma[57,58] dimension[58,62|58,60|60,62]integer right-parenthesis[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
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
      declarations: Declaration[34,63] name="transform" name[34,43] value[44,63]
        value: Function[44,63] name="translate" name[44,53]
          value[0]: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
          value[1]: Comma[57,58] value=","
          value[2]: Dimension[58,62] name="vw" value=-2 integer name[60,62] value[58,60]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{transform:translate(1px,-2vw)}}
```
