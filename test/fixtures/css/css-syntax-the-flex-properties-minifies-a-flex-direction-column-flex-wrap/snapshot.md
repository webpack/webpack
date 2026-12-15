## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,23] semicolon[23,24] ident[24,33] colon[33,34] ident[34,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="flex-direction" name[2,16] value[17,23]
      value: Ident[17,23] value="column"
    declarations[1]: Declaration[24,41] name="flex-wrap" name[24,33] value[34,41]
      value: Ident[34,41] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-direction: column;
  flex-wrap: balance;
}

```

## prints {"mode":"minify"}: code

```
a{flex-direction:column;flex-wrap:balance}
```

## prints {"mode":"copy"}: code

```
a{flex-direction:column;flex-wrap:balance}
```
