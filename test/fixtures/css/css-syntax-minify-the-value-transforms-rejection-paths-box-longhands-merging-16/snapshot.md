## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,15] semicolon[15,16] ident[16,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="flex-flow" name[2,11] value[12,15]
      value: Ident[12,15] value="row"
    declarations[1]: Declaration[16,30] name="flex-wrap" name[16,25] value[26,30]
      value: Ident[26,30] value="wrap"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-flow: row;
  flex-wrap: wrap;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:wrap}
```

## prints {"mode":"copy"}: code

```
a{flex-flow:row;flex-wrap:wrap}
```
