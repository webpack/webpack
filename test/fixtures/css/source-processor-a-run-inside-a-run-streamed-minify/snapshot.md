## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] whitespace[7,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] semicolon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="i"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="top" name[4,7] value[10,13]
      value: Dimension[10,13] name="px" value=0 integer name[11,13] value[10,11]
    declarations[1]: Declaration[16,26] name="top" name[16,19] value[22,25]
      value: Dimension[22,25] name="px" value=0 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
i {
  top: 0px;
  top: 0px;
}

```

## prints {"mode":"minify"}: code

```
i{top:0}
```

## prints {"mode":"copy"}: code

```
i { top : 0px ; top : 0px }
```
