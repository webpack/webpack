## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,19] semicolon[19,20] ident[20,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="text-emphasis" name[2,15] value[16,19]
      value: Ident[16,19] value="dot"
    declarations[1]: Declaration[20,43] name="text-emphasis-color" name[20,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-emphasis: dot;
  text-emphasis-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{text-emphasis:dot red}
```

## prints {"mode":"copy"}: code

```
a{text-emphasis:dot;text-emphasis-color:red}
```
