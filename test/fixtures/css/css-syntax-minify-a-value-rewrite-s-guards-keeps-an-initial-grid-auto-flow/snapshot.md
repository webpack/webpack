## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="grid-auto-flow" name[2,16] value[17,30]
      value[0]: Ident[17,20] value="row"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,24] value="row"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,30] value="dense"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-auto-flow: row row dense;
}

```

## prints {"mode":"minify"}: code

```
a{grid-auto-flow:row row dense}
```

## prints {"mode":"copy"}: code

```
a{grid-auto-flow:row row dense}
```
