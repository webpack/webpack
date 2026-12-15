## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,35] colon[35,36] ident[36,37] semicolon[37,38] ident[38,51] colon[51,52] ident[52,58] semicolon[58,59] ident[59,72] colon[72,73] ident[73,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[1,77]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,37] name="-webkit-outline" name[20,35] value[36,37]
      value: Ident[36,37] value="x"
    declarations[2]: Declaration[38,58] name="outline-style" name[38,51] value[52,58]
      value: Ident[52,58] value="dashed"
    declarations[3]: Declaration[59,76] name="outline-color" name[59,72] value[73,76]
      value: Ident[73,76] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  -webkit-outline: x;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:3px;-webkit-outline:x;outline-style:dashed;outline-color:red}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;-webkit-outline:x;outline-style:dashed;outline-color:red}
```
