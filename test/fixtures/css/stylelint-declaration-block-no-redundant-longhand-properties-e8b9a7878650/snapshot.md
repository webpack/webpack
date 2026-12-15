## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] ident[27,43] colon[43,44] whitespace[44,45] ident[45,51] semicolon[51,52] whitespace[52,53] ident[53,69] colon[69,70] whitespace[70,71] ident[71,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="border-top-width" name[4,20] value[22,25]
      value: Dimension[22,25] name="px" value=7 integer name[23,25] value[22,23]
    declarations[1]: Declaration[27,51] name="border-top-style" name[27,43] value[45,51]
      value: Ident[45,51] value="double"
    declarations[2]: Declaration[53,76] name="border-top-color" name[53,69] value[71,76]
      value: Ident[71,76] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 7px;
  border-top-style: double;
  border-top-color: green;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:7px double green}
```

## prints {"mode":"copy"}: code

```
a { border-top-width: 7px; border-top-style: double; border-top-color: green; }
```
