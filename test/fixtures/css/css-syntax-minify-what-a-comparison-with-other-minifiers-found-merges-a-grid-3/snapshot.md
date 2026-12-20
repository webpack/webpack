## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,27|23,26] semicolon[27,28] ident[28,46] colon[46,47] ident[47,51] semicolon[51,52] ident[52,73] colon[73,74] ident[74,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[1,79]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="grid-template-areas" name[2,21] value[22,27]
      value: String[22,27] value="a b" value[23,26]
    declarations[1]: Declaration[28,51] name="grid-template-rows" name[28,46] value[47,51]
      value: Ident[47,51] value="auto"
    declarations[2]: Declaration[52,78] name="grid-template-columns" name[52,73] value[74,78]
      value: Ident[74,78] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a b";
  grid-template-rows: auto;
  grid-template-columns: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a b"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a b";grid-template-rows:auto;grid-template-columns:none}
```
