## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,29] colon[29,30] ident[30,34] right-parenthesis[34,35] whitespace[35,36] ident[36,38] whitespace[38,39] left-parenthesis[39,40] ident[40,50] colon[50,51] url[51,57|55,56] right-parenthesis[57,58] left-curly-bracket[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="supports" name[1,9] block[58,66]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,29] value="-webkit-mask-image"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,34] value="none"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,38] value="or"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: SimpleBlock[39,58] value="("
      value[0]: Ident[40,50] value="mask-image"
      value[1]: Colon[50,51] value=":"
      value[2]: Url[51,57] value="x" value[55,56]
    rules: QualifiedRule[59,65] block[60,65]
      prelude: Ident[59,60] value="a"
      declarations: Declaration[61,64] name="x" name[61,62] value[63,64]
        value: Number[63,64] value=1 integer value[63,64]
```

## prints {"mode":"beautify"}: code

```
@supports (-webkit-mask-image: none) or (mask-image: url(x)) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-mask-image:none) or (mask-image:url(x)){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(-webkit-mask-image:none) or (mask-image:url(x)){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (-webkit-mask-image:none) or (mask-image:url(x)){a{x:1}}
```
