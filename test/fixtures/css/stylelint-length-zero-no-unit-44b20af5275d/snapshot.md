## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,13] name="Flex" name[4,8] value[10,13]
      value: Dimension[10,13] name="px" value=0 integer name[11,13] value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:0px}
```

## prints {"mode":"copy"}: code

```
a { Flex: 0px; }
```
