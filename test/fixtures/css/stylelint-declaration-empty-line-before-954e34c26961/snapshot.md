## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,18] ident[18,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,13] name="top" name[5,8] value[9,13]
      value: Dimension[9,13] name="px" value=15 integer name[11,13] value[9,11]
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
