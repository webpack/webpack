## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,23] whitespace[23,24] ident[24,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="grid-auto-flow" name[2,16] value[17,29]
      value[0]: Ident[17,23] value="column"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,29] value="dense"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-auto-flow: column dense;
}

```

## prints {"mode":"minify"}: code

```
a{grid-auto-flow:column dense}
```

## prints {"mode":"copy"}: code

```
a{grid-auto-flow:column dense}
```
