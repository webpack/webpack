## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,23] semicolon[23,24] ident[24,33] colon[33,34] ident[34,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="flex-direction" name[2,16] value[17,23]
      value: Ident[17,23] value="column"
    declarations[1]: Declaration[24,38] name="flex-wrap" name[24,33] value[34,38]
      value: Ident[34,38] value="wrap"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-direction: column;
  flex-wrap: wrap;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:column wrap}
```

## prints {"mode":"copy"}: code

```
a{flex-direction:column;flex-wrap:wrap}
```
