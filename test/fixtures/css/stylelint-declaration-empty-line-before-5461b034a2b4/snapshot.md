## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,18] ident[18,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,14] name="top" name[6,9] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[18,29] name="bottom" name[18,24] value[26,29]
      value: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;

  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px;bottom:5px}
```

## prints {"mode":"copy"}: code

```
a {

 top:15px;

 bottom: 5px;}
```
