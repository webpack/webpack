## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[10,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules: QualifiedRule[11,23] block[12,23]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
        value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media all{a{color:red}}
```
