## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="grid-area" name[2,11] value[12,18]
      value: Ident[12,18] value="MyArea"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: MyArea;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:MyArea}
```

## prints {"mode":"copy"}: code

```
a{grid-area:MyArea}
```
