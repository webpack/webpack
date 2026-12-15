## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,55|44,54] function[55,60|55,59] dimension[60,64|60,61|61,64]integer whitespace[64,65] delim[65,66] whitespace[66,67] percentage[67,69|67,68]integer right-parenthesis[69,70] right-parenthesis[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="container" name[1,10] block[30,73]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,72] block[33,72]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,71] name="transform" name[34,43] value[44,71]
        value: Function[44,71] name="translateX" name[44,54]
          value: Function[55,70] name="calc" name[55,59]
            value[0]: Dimension[60,64] name="rem" value=1 integer name[61,64] value[60,61]
            value[1]: Whitespace[64,65] value=" "
            value[2]: Delim[65,66] value="-"
            value[3]: Whitespace[66,67] value=" "
            value[4]: Percentage[67,69] value=0 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{transform:translateX(calc(1rem - 0%))}}
```
