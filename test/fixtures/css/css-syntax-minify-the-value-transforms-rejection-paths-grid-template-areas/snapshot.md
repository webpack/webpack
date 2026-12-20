## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,33|23,32] string[33,44|34,43] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,44] name="grid-template-areas" name[2,21] value[22,44]
      value[0]: String[22,33] value="head head" value[23,32]
      value[1]: String[33,44] value="foot ...." value[34,43]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "head head" "foot ....";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"head head""foot ."}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"head head""foot ...."}
```
