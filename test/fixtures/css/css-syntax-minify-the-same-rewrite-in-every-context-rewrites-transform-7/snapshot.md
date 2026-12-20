## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,43] colon[43,44] function[44,56|44,55] dimension[56,59|56,57|57,59]integer comma[59,60] number[60,61]integer comma[61,62] function[62,67|62,66] percentage[67,69|67,68]integer whitespace[69,70] delim[70,71] whitespace[71,72] dimension[72,75|72,73|73,75]integer right-parenthesis[75,76] right-parenthesis[76,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="container" name[1,10] block[30,79]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,78] block[33,78]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,77] name="transform" name[34,43] value[44,77]
        value: Function[44,77] name="translate3d" name[44,55]
          value[0]: Dimension[56,59] name="px" value=1 integer name[57,59] value[56,57]
          value[1]: Comma[59,60] value=","
          value[2]: Number[60,61] value=0 integer value[60,61]
          value[3]: Comma[61,62] value=","
          value[4]: Function[62,76] name="calc" name[62,66]
            value[0]: Percentage[67,69] value=0 integer value[67,68]
            value[1]: Whitespace[69,70] value=" "
            value[2]: Delim[70,71] value="+"
            value[3]: Whitespace[71,72] value=" "
            value[4]: Dimension[72,75] name="px" value=2 integer name[73,75] value[72,73]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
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
@container card (width>=400px){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
