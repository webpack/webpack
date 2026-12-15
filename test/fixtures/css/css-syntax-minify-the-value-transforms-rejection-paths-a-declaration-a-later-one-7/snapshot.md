## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] ident[28,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,33] name="background" name[17,27] value[28,33]
      value: Ident[28,33] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: white;
}

```

## prints {"mode":"minify"}: code

```
a{background:#fff}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:white}
```
