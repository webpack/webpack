## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,17] comment[17,37|19,35|17,19]/* whitespace[37,40] ident[40,46] colon[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[40,51] name="bottom" name[40,46] value[48,51]
      value: Dimension[48,51] name="px" value=5 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
  /* I am a comment */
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
 top: 15px;
 /* I am a comment */ 
 bottom: 5px;}
```
