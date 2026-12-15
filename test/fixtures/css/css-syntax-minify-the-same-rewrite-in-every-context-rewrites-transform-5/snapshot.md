## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,50|38,49] dimension[50,53|50,51|51,53]integer comma[53,54] number[54,55]integer comma[55,56] function[56,61|56,60] percentage[61,63|61,62]integer whitespace[63,64] delim[64,65] whitespace[65,66] dimension[66,69|66,67|67,69]integer right-parenthesis[69,70] right-parenthesis[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="supports" name[1,9] block[24,73]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,72] block[27,72]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,71] name="transform" name[28,37] value[38,71]
        value: Function[38,71] name="translate3d" name[38,49]
          value[0]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
          value[1]: Comma[53,54] value=","
          value[2]: Number[54,55] value=0 integer value[54,55]
          value[3]: Comma[55,56] value=","
          value[4]: Function[56,70] name="calc" name[56,60]
            value[0]: Percentage[61,63] value=0 integer value[61,62]
            value[1]: Whitespace[63,64] value=" "
            value[2]: Delim[64,65] value="+"
            value[3]: Whitespace[65,66] value=" "
            value[4]: Dimension[66,69] name="px" value=2 integer name[67,69] value[66,67]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
