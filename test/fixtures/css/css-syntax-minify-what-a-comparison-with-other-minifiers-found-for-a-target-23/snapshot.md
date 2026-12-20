## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] ident[15,25] colon[25,26] ident[26,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="supports" name[1,9] block[31,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,31] value="("
      value[0]: Ident[15,25] value="mask-image"
      value[1]: Colon[25,26] value=":"
      value[2]: Ident[26,30] value="none"
    rules: QualifiedRule[32,38] block[33,38]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,37] name="x" name[34,35] value[36,37]
        value: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@supports not (mask-image: none) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports not (mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports not (mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports not (mask-image:none){a{x:1}}
```
