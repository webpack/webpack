## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,18|16,17|17,18]integer semicolon[18,19] ident[19,32] colon[32,33] ident[33,39] semicolon[39,40] ident[40,53] colon[53,54] ident[54,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="outline-width" name[2,15] value[16,18]
      value: Dimension[16,18] name="s" value=2 integer name[17,18] value[16,17]
    declarations[1]: Declaration[19,39] name="outline-style" name[19,32] value[33,39]
      value: Ident[33,39] value="dashed"
    declarations[2]: Declaration[40,57] name="outline-color" name[40,53] value[54,57]
      value: Ident[54,57] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 2s;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:2s;outline-style:dashed;outline-color:red}
```

## prints {"mode":"copy"}: code

```
a{outline-width:2s;outline-style:dashed;outline-color:red}
```
