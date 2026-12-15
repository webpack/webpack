## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,18] comment[18,38|20,36|18,20]/* whitespace[38,42] ident[42,48] colon[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] value[11,15]
      value: Dimension[11,15] name="px" value=15 integer name[13,15] value[11,13]
    declarations[1]: Declaration[42,53] name="bottom" name[42,48] value[50,53]
      value: Dimension[50,53] name="px" value=5 integer name[51,53] value[50,51]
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
