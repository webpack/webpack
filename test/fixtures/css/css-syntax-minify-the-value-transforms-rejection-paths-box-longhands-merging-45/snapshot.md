## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] ident[18,23] semicolon[23,24] ident[24,49] colon[49,50] ident[50,53] semicolon[53,54] ident[54,71] colon[71,72] ident[72,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[1,77]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="border-left" name[2,13] value[14,23]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,23] value="solid"
    declarations[1]: Declaration[24,53] name="border-inline-start-color" name[24,49] value[50,53]
      value: Ident[50,53] value="red"
    declarations[2]: Declaration[54,76] name="border-left-color" name[54,71] value[72,76]
      value: Ident[72,76] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: 1px solid;
  border-inline-start-color: red;
  border-left-color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:1px solid;border-inline-start-color:red;border-left-color:blue}
```

## prints {"mode":"copy"}: code

```
a{border-left:1px solid;border-inline-start-color:red;border-left-color:blue}
```
