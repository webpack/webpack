## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] left-parenthesis[15,16] ident[16,34] colon[34,35] ident[35,39] right-parenthesis[39,40] whitespace[40,41] ident[41,43] whitespace[43,44] left-parenthesis[44,45] ident[45,55] colon[55,56] ident[56,60] right-parenthesis[60,61] right-parenthesis[61,62] left-curly-bracket[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="supports" name[1,9] block[62,70]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,62] value="("
      value[0]: SimpleBlock[15,40] value="("
        value[0]: Ident[16,34] value="-webkit-mask-image"
        value[1]: Colon[34,35] value=":"
        value[2]: Ident[35,39] value="none"
      value[1]: Whitespace[40,41] value=" "
      value[2]: Ident[41,43] value="or"
      value[3]: Whitespace[43,44] value=" "
      value[4]: SimpleBlock[44,61] value="("
        value[0]: Ident[45,55] value="mask-image"
        value[1]: Colon[55,56] value=":"
        value[2]: Ident[56,60] value="none"
    rules: QualifiedRule[63,69] block[64,69]
      prelude: Ident[63,64] value="a"
      declarations: Declaration[65,68] name="x" name[65,66] value[67,68]
        value: Number[67,68] value=1 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@supports not ((-webkit-mask-image: none) or (mask-image: none)) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not ((-webkit-mask-image:none) or (mask-image:none)){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports not (mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports not ((-webkit-mask-image:none) or (mask-image:none)){a{x:1}}
```
