## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,27] semicolon[27,28] ident[28,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,71] colon[71,72] ident[72,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="border-bottom-style" name[2,21] value[22,27]
      value: Ident[22,27] value="solid"
    declarations[1]: Declaration[28,51] name="border-bottom-width" name[28,47] value[48,51]
      value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[2]: Declaration[52,75] name="border-bottom-color" name[52,71] value[72,75]
      value: Ident[72,75] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-bottom-style: solid;
  border-bottom-width: 1px;
  border-bottom-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-bottom:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-bottom-style:solid;border-bottom-width:1px;border-bottom-color:red}
```
