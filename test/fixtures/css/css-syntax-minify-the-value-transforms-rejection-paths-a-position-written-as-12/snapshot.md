## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background-position" name[2,21] value[22,27]
      value: Ident[22,27] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: right;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:right}
```
