## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,33] colon[33,34] ident[34,38] semicolon[38,39] ident[39,52] colon[52,53] ident[53,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,38] name="outline-style" name[20,33] value[34,38]
      value: Ident[34,38] value="auto"
    declarations[2]: Declaration[39,57] name="outline-color" name[39,52] value[53,57]
      value: Ident[53,57] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-style: auto;
  outline-color: auto;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:3px;outline-style:auto;outline-color:auto}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-style:auto;outline-color:auto}
```
