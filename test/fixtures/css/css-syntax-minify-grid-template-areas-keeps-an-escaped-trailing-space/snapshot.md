## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,29|23,28] right-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,33] colon[33,34] ident[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="grid-template-areas" name[2,21] value[22,29]
      value: String[22,29] value="a b " value[23,28]
  rules[1]: QualifiedRule[30,36] block[31,36]
    prelude: Ident[30,31] value="c"
    declarations: Declaration[32,35] name="d" name[32,33] value[34,35]
      value: Ident[34,35] value="e"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a b\ ";
}
c {
  d: e;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a b\ "}c{d:e}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a b\ "}c{d:e}
```
