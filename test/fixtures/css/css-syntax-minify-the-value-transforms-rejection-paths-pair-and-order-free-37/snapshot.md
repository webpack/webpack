## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,33] colon[33,34] ident[34,40] semicolon[40,41] ident[41,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,40] name="outline-style" name[20,33] value[34,40]
      value: Ident[34,40] value="dashed"
    declarations[2]: Declaration[41,58] name="outline-color" name[41,54] value[55,58]
      value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline:3px dashed red}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-style:dashed;outline-color:red}
```
