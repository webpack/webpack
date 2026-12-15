## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,34] colon[34,35] dimension[35,38|35,36|36,38]integer semicolon[38,39] ident[39,52] colon[52,53] ident[53,59] semicolon[59,60] ident[60,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,38] name="outline-offset" name[20,34] value[35,38]
      value: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
    declarations[2]: Declaration[39,59] name="outline-style" name[39,52] value[53,59]
      value: Ident[53,59] value="dashed"
    declarations[3]: Declaration[60,77] name="outline-color" name[60,73] value[74,77]
      value: Ident[74,77] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-offset: 1px;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline:3px dashed red;outline-offset:1px}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-offset:1px;outline-style:dashed;outline-color:red}
```
