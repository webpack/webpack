## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] ident[29,33] semicolon[33,34] ident[34,60] colon[60,61] ident[61,65] comma[65,66] ident[66,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[1,79]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="transition-timing-function" name[2,28] value[29,33]
      value: Ident[29,33] value="ease"
    declarations[1]: Declaration[34,78] name="transition-timing-function" name[34,60] value[61,78]
      value[0]: Ident[61,65] value="ease"
      value[1]: Comma[65,66] value=","
      value[2]: Ident[66,78] value="-webkit-ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: ease;
  transition-timing-function: ease, -webkit-ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:ease;transition-timing-function:ease,-webkit-ease}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:ease;transition-timing-function:ease,-webkit-ease}
```
