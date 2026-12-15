## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,45] colon[45,46] ident[46,52] semicolon[52,53] ident[53,66] colon[66,67] ident[67,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[1,71]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,31] name="outline-x" name[20,29] value[30,31]
      value: Number[30,31] value=1 integer value[30,31]
    declarations[2]: Declaration[32,52] name="outline-style" name[32,45] value[46,52]
      value: Ident[46,52] value="dashed"
    declarations[3]: Declaration[53,70] name="outline-color" name[53,66] value[67,70]
      value: Ident[67,70] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-x: 1;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:3px;outline-x:1;outline-style:dashed;outline-color:red}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-x:1;outline-style:dashed;outline-color:red}
```
