## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,19] colon[19,20] ident[20,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="supports" name[1,9] block[27,35]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: Ident[11,19] value="position"
      value[1]: Colon[19,20] value=":"
      value[2]: Ident[20,26] value="sticky"
    rules: QualifiedRule[28,34] block[29,34]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@supports (position: sticky) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(position:sticky){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(position:sticky){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (position:sticky){a{x:1}}
```
