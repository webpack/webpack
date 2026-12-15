## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,27] colon[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] ident[32,57] colon[57,58] ident[58,63] semicolon[63,64] ident[64,89] colon[89,90] ident[90,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[1,94]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="border-inline-start-width" name[2,27] value[28,31]
      value: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
    declarations[1]: Declaration[32,63] name="border-inline-start-style" name[32,57] value[58,63]
      value: Ident[58,63] value="solid"
    declarations[2]: Declaration[64,93] name="border-inline-start-color" name[64,89] value[90,93]
      value: Ident[90,93] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-inline-start-width: 1px;
  border-inline-start-style: solid;
  border-inline-start-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-inline-start:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-inline-start-width:1px;border-inline-start-style:solid;border-inline-start-color:red}
```
