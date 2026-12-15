## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,19] semicolon[19,20] ident[20,34] colon[34,35] ident[35,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="flex-wrap" name[2,11] value[12,19]
      value: Ident[12,19] value="inherit"
    declarations[1]: Declaration[20,41] name="flex-direction" name[20,34] value[35,41]
      value: Ident[35,41] value="column"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-wrap: inherit;
  flex-direction: column;
}

```

## prints {"mode":"minify"}: code

```
a{flex-wrap:inherit;flex-direction:column}
```

## prints {"mode":"copy"}: code

```
a{flex-wrap:inherit;flex-direction:column}
```
