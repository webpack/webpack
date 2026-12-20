## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] ident[17,22] semicolon[22,23] ident[23,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="border-top" name[2,12] value[13,22]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
    declarations[1]: Declaration[23,44] name="border-left-color" name[23,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top: 1px solid;
  border-left-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px solid;border-left-color:red}
```

## prints {"mode":"copy"}: code

```
a{border-top:1px solid;border-left-color:red}
```
