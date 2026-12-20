## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background" name[2,12] value[13,27]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="border-box"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red border-box;
}

```

## prints {"mode":"minify"}: code

```
a{background:red border-box}
```

## prints {"mode":"copy"}: code

```
a{background:red border-box}
```
