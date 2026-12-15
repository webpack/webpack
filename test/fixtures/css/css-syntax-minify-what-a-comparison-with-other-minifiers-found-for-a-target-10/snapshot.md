## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,29] colon[29,30] ident[30,34] right-parenthesis[34,35] whitespace[35,36] ident[36,38] whitespace[38,39] left-parenthesis[39,40] ident[40,50] colon[50,51] ident[51,55] right-parenthesis[55,56] whitespace[56,57] ident[57,59] whitespace[59,60] left-parenthesis[60,61] ident[61,62] colon[62,63] ident[63,64] right-parenthesis[64,65] left-curly-bracket[65,66] ident[66,67] left-curly-bracket[67,68] ident[68,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="supports" name[1,9] block[65,73]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,29] value="-webkit-mask-image"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,34] value="none"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,38] value="or"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: SimpleBlock[39,56] value="("
      value[0]: Ident[40,50] value="mask-image"
      value[1]: Colon[50,51] value=":"
      value[2]: Ident[51,55] value="none"
    prelude[6]: Whitespace[56,57] value=" "
    prelude[7]: Ident[57,59] value="or"
    prelude[8]: Whitespace[59,60] value=" "
    prelude[9]: SimpleBlock[60,65] value="("
      value[0]: Ident[61,62] value="x"
      value[1]: Colon[62,63] value=":"
      value[2]: Ident[63,64] value="y"
    rules: QualifiedRule[66,72] block[67,72]
      prelude: Ident[66,67] value="a"
      declarations: Declaration[68,71] name="x" name[68,69] value[70,71]
        value: Number[70,71] value=1 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
@supports (-webkit-mask-image: none) or (mask-image: none) or (x: y) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-mask-image:none) or (mask-image:none) or (x:y){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(mask-image:none) or (x:y){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (-webkit-mask-image:none) or (mask-image:none) or (x:y){a{x:1}}
```
