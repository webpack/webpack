## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="starting-style" name[1,15] block[15,30]
    rules: QualifiedRule[16,29] block[18,29]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,28] name="opacity" name[19,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{opacity:0}}
```
