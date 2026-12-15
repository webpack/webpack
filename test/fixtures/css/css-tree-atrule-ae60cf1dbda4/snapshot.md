## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,14] colon[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="font-face" name[1,10] block[11,21]
    prelude: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,19] block[17,19]
      prelude[0]: Ident[13,14] value="a"
      prelude[1]: Colon[14,15] value=":"
      prelude[2]: Ident[15,16] value="b"
      prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@font-face {
  a:b {
  }
}

```

## prints {"mode":"minify"}: code

```
@font-face{}
```

## prints {"mode":"copy"}: code

```
@font-face { a:b {} }
```
