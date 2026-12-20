## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,20] semicolon[20,21] ident[21,33] colon[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] ident[38,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="border-style" name[2,14] value[15,20]
      value: Ident[15,20] value="solid"
    declarations[1]: Declaration[21,37] name="border-width" name[21,33] value[34,37]
      value: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
    declarations[2]: Declaration[38,54] name="border-color" name[38,50] value[51,54]
      value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-style: solid;
  border-width: 1px;
  border-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-style:solid;border-width:1px;border-color:red}
```

## prints {"mode":"copy"}: code

```
a{border-style:solid;border-width:1px;border-color:red}
```
