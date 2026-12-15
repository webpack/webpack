## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] ident[13,18] semicolon[18,19] ident[19,24] colon[24,25] ident[25,28] semicolon[28,29] ident[29,45] colon[45,46] dimension[46,49|46,47|47,49]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="border" name[2,8] value[9,18]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,18] value="solid"
    declarations[1]: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
    declarations[2]: Declaration[29,49] name="border-top-width" name[29,45] value[46,49]
      value: Dimension[46,49] name="px" value=2 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid;
  color: red;
  border-top-width: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;border:1px solid;border-top-width:2px}
```

## prints {"mode":"copy"}: code

```
a{border:1px solid;color:red;border-top-width:2px}
```
