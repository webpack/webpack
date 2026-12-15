## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,18] semicolon[18,19] ident[19,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="flex-flow" name[2,11] value[12,18]
      value: Ident[12,18] value="column"
    declarations[1]: Declaration[19,33] name="flex-wrap" name[19,28] value[29,33]
      value: Ident[29,33] value="wrap"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-flow: column;
  flex-wrap: wrap;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:column wrap}
```

## prints {"mode":"copy"}: code

```
a{flex-flow:column;flex-wrap:wrap}
```
