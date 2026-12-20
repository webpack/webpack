## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,21] colon[21,22] ident[22,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="supports" name[1,9] block[27,35]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: Ident[11,21] value="mask-image"
      value[1]: Colon[21,22] value=":"
      value[2]: Ident[22,26] value="none"
    rules: QualifiedRule[28,34] block[29,34]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@supports (mask-image: none) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (mask-image:none){a{x:1}}
```
