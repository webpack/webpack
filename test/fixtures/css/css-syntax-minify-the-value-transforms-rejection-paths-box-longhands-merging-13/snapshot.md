## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] ident[17,22] semicolon[22,23] ident[23,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="border-top" name[2,12] value[13,22]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
    declarations[1]: Declaration[23,43] name="border-top-color" name[23,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top: 1px solid;
  border-top-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-top:1px solid;border-top-color:red}
```
