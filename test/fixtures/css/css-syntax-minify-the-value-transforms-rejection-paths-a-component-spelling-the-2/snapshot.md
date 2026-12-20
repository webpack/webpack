## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,20] whitespace[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="grid-auto-flow" name[2,16] value[17,26]
      value[0]: Ident[17,20] value="row"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,26] value="dense"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-auto-flow: row dense;
}

```

## prints {"mode":"minify"}: code

```
a{grid-auto-flow:dense}
```

## prints {"mode":"copy"}: code

```
a{grid-auto-flow:row dense}
```
