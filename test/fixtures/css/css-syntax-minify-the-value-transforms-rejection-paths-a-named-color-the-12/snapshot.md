## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="grid-area" name[2,11] value[12,17]
      value: Ident[12,17] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: white;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:white}
```

## prints {"mode":"copy"}: code

```
a{grid-area:white}
```
