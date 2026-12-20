## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,50|38,49] function[50,55|50,54] percentage[55,57|55,56]integer whitespace[57,58] delim[58,59] whitespace[59,60] dimension[60,63|60,61|61,63]integer right-parenthesis[63,64] comma[64,65] number[65,66]integer comma[66,67] function[67,72|67,71] percentage[72,74|72,73]integer whitespace[74,75] delim[75,76] whitespace[76,77] dimension[77,80|77,78|78,80]integer right-parenthesis[80,81] right-parenthesis[81,82] right-curly-bracket[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: AtRule[0,84] name="supports" name[1,9] block[24,84]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,83] block[27,83]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,82] name="transform" name[28,37] value[38,82]
        value: Function[38,82] name="translate3d" name[38,49]
          value[0]: Function[50,64] name="calc" name[50,54]
            value[0]: Percentage[55,57] value=0 integer value[55,56]
            value[1]: Whitespace[57,58] value=" "
            value[2]: Delim[58,59] value="+"
            value[3]: Whitespace[59,60] value=" "
            value[4]: Dimension[60,63] name="px" value=1 integer name[61,63] value[60,61]
          value[1]: Comma[64,65] value=","
          value[2]: Number[65,66] value=0 integer value[65,66]
          value[3]: Comma[66,67] value=","
          value[4]: Function[67,81] name="calc" name[67,71]
            value[0]: Percentage[72,74] value=0 integer value[72,73]
            value[1]: Whitespace[74,75] value=" "
            value[2]: Delim[75,76] value="+"
            value[3]: Whitespace[76,77] value=" "
            value[4]: Dimension[77,80] name="px" value=2 integer name[78,80] value[77,78]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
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
@supports (display:grid){.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
