## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="margin" name[2,8] value[9,16]
      value: Ident[9,16] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: initial;
}

```

## prints {"mode":"minify"}: code

```
a{margin:initial}
```

## prints {"mode":"copy"}: code

```
a{margin:initial}
```
