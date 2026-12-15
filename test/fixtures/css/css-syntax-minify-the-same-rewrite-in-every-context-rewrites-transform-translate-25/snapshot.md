## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,49|38,48] function[49,54|49,53] dimension[54,58|54,55|55,58]integer whitespace[58,59] delim[59,60] whitespace[60,61] percentage[61,63|61,62]integer right-parenthesis[63,64] right-parenthesis[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: AtRule[0,67] name="supports" name[1,9] block[24,67]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,66] block[27,66]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,65] name="transform" name[28,37] value[38,65]
        value: Function[38,65] name="translateX" name[38,48]
          value: Function[49,64] name="calc" name[49,53]
            value[0]: Dimension[54,58] name="rem" value=1 integer name[55,58] value[54,55]
            value[1]: Whitespace[58,59] value=" "
            value[2]: Delim[59,60] value="-"
            value[3]: Whitespace[60,61] value=" "
            value[4]: Percentage[61,63] value=0 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translateX(calc(1rem - 0%))}}
```
