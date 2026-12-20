## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,33|23,32] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="grid-template-areas" name[2,21] value[22,33]
      value: String[22,33] value="... ... a" value[23,32]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "... ... a";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:". . a"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"... ... a"}
```
