## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,55|44,54] function[55,60|55,59] percentage[60,62|60,61]integer whitespace[62,63] delim[63,64] whitespace[64,65] dimension[65,68|65,66|66,68]integer right-parenthesis[68,69] right-parenthesis[69,70] right-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,72] name="container" name[1,10] block[30,72]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,71] block[33,71]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,70] name="transform" name[34,43] value[44,70]
        value: Function[44,70] name="translateZ" name[44,54]
          value: Function[55,69] name="calc" name[55,59]
            value[0]: Percentage[60,62] value=0 integer value[60,61]
            value[1]: Whitespace[62,63] value=" "
            value[2]: Delim[63,64] value="+"
            value[3]: Whitespace[64,65] value=" "
            value[4]: Dimension[65,68] name="px" value=1 integer name[66,68] value[65,66]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{transform:translateZ(calc(0% + 1px))}}
```
