## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,20] ident[20,24] colon[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer semicolon[30,31] whitespace[31,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[20,30] name="top3" name[20,24] value[26,30]
      value: Dimension[26,30] name="px" value=15 integer name[28,30] value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  top3: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top3:15px}
```

## prints {"mode":"copy"}: code

```
a {
/* comment */ 
 top3: 15px; 

 }
```
