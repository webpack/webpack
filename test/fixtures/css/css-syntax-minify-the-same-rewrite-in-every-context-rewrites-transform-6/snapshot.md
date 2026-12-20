## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,56|44,55] function[56,61|56,60] percentage[61,63|61,62]integer whitespace[63,64] delim[64,65] whitespace[65,66] dimension[66,69|66,67|67,69]integer right-parenthesis[69,70] comma[70,71] number[71,72]integer comma[72,73] function[73,78|73,77] percentage[78,80|78,79]integer whitespace[80,81] delim[81,82] whitespace[82,83] dimension[83,86|83,84|84,86]integer right-parenthesis[86,87] right-parenthesis[87,88] right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: AtRule[0,90] name="container" name[1,10] block[30,90]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,89] block[33,89]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,88] name="transform" name[34,43] value[44,88]
        value: Function[44,88] name="translate3d" name[44,55]
          value[0]: Function[56,70] name="calc" name[56,60]
            value[0]: Percentage[61,63] value=0 integer value[61,62]
            value[1]: Whitespace[63,64] value=" "
            value[2]: Delim[64,65] value="+"
            value[3]: Whitespace[65,66] value=" "
            value[4]: Dimension[66,69] name="px" value=1 integer name[67,69] value[66,67]
          value[1]: Comma[70,71] value=","
          value[2]: Number[71,72] value=0 integer value[71,72]
          value[3]: Comma[72,73] value=","
          value[4]: Function[73,87] name="calc" name[73,77]
            value[0]: Percentage[78,80] value=0 integer value[78,79]
            value[1]: Whitespace[80,81] value=" "
            value[2]: Delim[81,82] value="+"
            value[3]: Whitespace[82,83] value=" "
            value[4]: Dimension[83,86] name="px" value=2 integer name[84,86] value[83,84]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
