## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,30] colon[30,31] ident[31,35] right-parenthesis[35,36] whitespace[36,37] ident[37,39] whitespace[39,40] left-parenthesis[40,41] ident[41,51] colon[51,52] ident[52,56] right-parenthesis[56,57] right-parenthesis[57,58] left-curly-bracket[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="supports" name[1,9] block[58,66]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,58] value="("
      value[0]: SimpleBlock[11,36] value="("
        value[0]: Ident[12,30] value="-webkit-mask-image"
        value[1]: Colon[30,31] value=":"
        value[2]: Ident[31,35] value="none"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Ident[37,39] value="or"
      value[3]: Whitespace[39,40] value=" "
      value[4]: SimpleBlock[40,57] value="("
        value[0]: Ident[41,51] value="mask-image"
        value[1]: Colon[51,52] value=":"
        value[2]: Ident[52,56] value="none"
    rules: QualifiedRule[59,65] block[60,65]
      prelude: Ident[59,60] value="a"
      declarations: Declaration[61,64] name="x" name[61,62] value[63,64]
        value: Number[63,64] value=1 integer value[63,64]
```

## prints {"mode":"beautify"}: code

```
@supports ((-webkit-mask-image: none) or (mask-image: none)) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-mask-image:none) or (mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports ((-webkit-mask-image:none) or (mask-image:none)){a{x:1}}
```
