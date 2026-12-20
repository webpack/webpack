## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,21] colon[21,22] ident[22,26] right-parenthesis[26,27] whitespace[27,28] ident[28,30] whitespace[30,31] left-parenthesis[31,32] ident[32,33] colon[33,34] ident[34,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="supports" name[1,9] block[36,44]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: Ident[11,21] value="mask-image"
      value[1]: Colon[21,22] value=":"
      value[2]: Ident[22,26] value="none"
    prelude[2]: Whitespace[27,28] value=" "
    prelude[3]: Ident[28,30] value="or"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,36] value="("
      value[0]: Ident[32,33] value="x"
      value[1]: Colon[33,34] value=":"
      value[2]: Ident[34,35] value="y"
    rules: QualifiedRule[37,43] block[38,43]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,42] name="x" name[39,40] value[41,42]
        value: Number[41,42] value=1 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
@supports (mask-image: none) or (x: y) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(mask-image:none) or (x:y){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(mask-image:none) or (x:y){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (mask-image:none) or (x:y){a{x:1}}
```
