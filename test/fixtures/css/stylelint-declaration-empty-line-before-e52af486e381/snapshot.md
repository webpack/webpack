## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] comment[17,30|19,28|17,19]/* whitespace[30,32] ident[32,38] colon[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] value[11,15]
      value: Dimension[11,15] name="px" value=15 integer name[13,15] value[11,13]
    declarations[1]: Declaration[32,43] name="bottom" name[32,38] value[40,43]
      value: Dimension[40,43] name="px" value=5 integer name[41,43] value[40,41]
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

 top: 15px; /* comment */
 bottom: 5px;
}
```
