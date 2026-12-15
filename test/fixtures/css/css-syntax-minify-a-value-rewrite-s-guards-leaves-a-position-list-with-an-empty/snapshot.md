## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] comma[22,23] ident[23,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background-position" name[2,21] value[22,27]
      value[0]: Comma[22,23] value=","
      value[1]: Ident[23,27] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: , left;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:,left}
```

## prints {"mode":"copy"}: code

```
a{background-position:,left}
```
