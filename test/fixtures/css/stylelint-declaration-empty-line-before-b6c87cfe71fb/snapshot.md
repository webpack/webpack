## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,18] comment[18,31|20,29|18,20]/* whitespace[31,32] ident[32,38] colon[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer semicolon[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,14] name="top" name[6,9] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[32,43] name="bottom" name[32,38] value[40,43]
      value: Dimension[40,43] name="px" value=5 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
  /* comment */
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
 /* comment */ bottom: 5px;}
```
