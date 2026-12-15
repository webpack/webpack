## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,33] colon[33,34] ident[34,40] semicolon[40,41] ident[41,54] colon[54,55] hash[55,60|56,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,40] name="outline-style" name[20,33] value[34,40]
      value: Ident[34,40] value="dashed"
    declarations[2]: Declaration[41,60] name="outline-color" name[41,54] value[55,60]
      value: Hash[55,60] value="1234" name[56,60]
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-style: dashed;
  outline-color: #1234;
}

```

## prints {"mode":"minify"}: code

```
a{outline:3px dashed#1234}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-style:dashed;outline-color:#1234}
```
