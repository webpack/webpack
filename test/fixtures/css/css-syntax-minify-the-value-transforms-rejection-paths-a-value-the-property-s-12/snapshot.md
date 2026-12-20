## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="text-align" name[2,12] value[13,20]
      value: Ident[13,20] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: initial;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:start}
```

## prints {"mode":"copy"}: code

```
a{text-align:initial}
```
