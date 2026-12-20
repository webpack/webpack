## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,54|44,53] function[54,59|54,58] percentage[59,61|59,60]integer whitespace[61,62] delim[62,63] whitespace[63,64] dimension[64,67|64,65|65,67]integer right-parenthesis[67,68] comma[68,69] function[69,74|69,73] percentage[74,76|74,75]integer whitespace[76,77] delim[77,78] whitespace[78,79] dimension[79,82|79,80|80,82]integer right-parenthesis[82,83] right-parenthesis[83,84] right-curly-bracket[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: AtRule[0,86] name="container" name[1,10] block[30,86]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,85] block[33,85]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,84] name="transform" name[34,43] value[44,84]
        value: Function[44,84] name="translate" name[44,53]
          value[0]: Function[54,68] name="calc" name[54,58]
            value[0]: Percentage[59,61] value=0 integer value[59,60]
            value[1]: Whitespace[61,62] value=" "
            value[2]: Delim[62,63] value="+"
            value[3]: Whitespace[63,64] value=" "
            value[4]: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
          value[1]: Comma[68,69] value=","
          value[2]: Function[69,83] name="calc" name[69,73]
            value[0]: Percentage[74,76] value=0 integer value[74,75]
            value[1]: Whitespace[76,77] value=" "
            value[2]: Delim[77,78] value="-"
            value[3]: Whitespace[78,79] value=" "
            value[4]: Dimension[79,82] name="vw" value=2 integer name[80,82] value[79,80]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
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
@container card (width>=400px){.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
