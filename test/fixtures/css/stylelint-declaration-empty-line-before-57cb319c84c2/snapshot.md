## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,24|6,22|4,6]/* whitespace[24,28] ident[28,34] colon[34,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] whitespace[40,42] ident[42,45] colon[45,46] whitespace[46,47] dimension[47,51|47,49|49,51]integer semicolon[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[28,39] name="bottom" name[28,34] value[36,39]
      value: Dimension[36,39] name="px" value=5 integer name[37,39] value[36,37]
    declarations[1]: Declaration[42,51] name="top" name[42,45] value[47,51]
      value: Dimension[47,51] name="px" value=15 integer name[49,51] value[47,49]
```

## prints {"mode":"beautify"}: code

```
a {
  /* I am a comment */

  bottom: 5px;

  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{bottom:5px;top:15px}
```

## prints {"mode":"copy"}: code

```
a {
/* I am a comment */ 

 bottom: 5px;

top: 15px;}
```
