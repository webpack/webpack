## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,19] comment[19,39|21,37|19,21]/* whitespace[39,41] ident[41,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,17] name="color" name[6,11] value[13,17]
      value: Ident[13,17] value="pink"
    declarations[1]: Declaration[41,52] name="bottom" name[41,47] value[49,52]
      value: Dimension[49,52] name="px" value=5 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink; /* I am a comment */
  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;bottom:5px}
```

## prints {"mode":"copy"}: code

```
a {

 color: pink; /* I am a comment */
 bottom: 5px;}
```
