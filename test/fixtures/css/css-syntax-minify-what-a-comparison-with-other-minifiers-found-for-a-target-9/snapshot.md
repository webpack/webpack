## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,29] colon[29,30] ident[30,34] right-parenthesis[34,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] ident[41,51] colon[51,52] ident[52,56] right-parenthesis[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="supports" name[1,9] block[57,65]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,29] value="-webkit-mask-image"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,34] value="none"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,39] value="and"
    prelude[4]: Whitespace[39,40] value=" "
    prelude[5]: SimpleBlock[40,57] value="("
      value[0]: Ident[41,51] value="mask-image"
      value[1]: Colon[51,52] value=":"
      value[2]: Ident[52,56] value="none"
    rules: QualifiedRule[58,64] block[59,64]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,63] name="x" name[60,61] value[62,63]
        value: Number[62,63] value=1 integer value[62,63]
```

## prints {"mode":"beautify"}: code

```
@supports (-webkit-mask-image: none) and (mask-image: none) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-mask-image:none) and (mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(-webkit-mask-image:none) and (mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (-webkit-mask-image:none) and (mask-image:none){a{x:1}}
```
