## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,49|38,48] function[49,54|49,53] percentage[54,56|54,55]integer whitespace[56,57] delim[57,58] whitespace[58,59] dimension[59,62|59,60|60,62]integer right-parenthesis[62,63] right-parenthesis[63,64] right-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="supports" name[1,9] block[24,66]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,65] block[27,65]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,64] name="transform" name[28,37] value[38,64]
        value: Function[38,64] name="translateZ" name[38,48]
          value: Function[49,63] name="calc" name[49,53]
            value[0]: Percentage[54,56] value=0 integer value[54,55]
            value[1]: Whitespace[56,57] value=" "
            value[2]: Delim[57,58] value="+"
            value[3]: Whitespace[58,59] value=" "
            value[4]: Dimension[59,62] name="px" value=1 integer name[60,62] value[59,60]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translateZ(calc(0% + 1px))}}
```
