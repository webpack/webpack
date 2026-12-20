## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,15] comment[15,28|17,26|15,17]/* whitespace[28,31] ident[31,37] colon[37,38] whitespace[38,39] dimension[39,42|39,40|40,42]integer semicolon[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,13] name="top" name[5,8] value[9,13]
      value: Dimension[9,13] name="px" value=15 integer name[11,13] value[9,11]
    declarations[1]: Declaration[31,42] name="bottom" name[31,37] value[39,42]
      value: Dimension[39,42] name="px" value=5 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px; /* comment */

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
 top:15px; /* comment */

 bottom: 5px;}
```
