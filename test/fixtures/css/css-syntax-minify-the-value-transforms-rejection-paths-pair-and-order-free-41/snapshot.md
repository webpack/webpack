## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] ident[23,39] colon[39,40] ident[40,45] semicolon[45,46] ident[46,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="border-top-width" name[2,18] value[19,22]
      value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    declarations[1]: Declaration[23,45] name="border-top-style" name[23,39] value[40,45]
      value: Ident[40,45] value="solid"
    declarations[2]: Declaration[46,66] name="border-top-color" name[46,62] value[63,66]
      value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-top-style: solid;
  border-top-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-top-width:1px;border-top-style:solid;border-top-color:red}
```
