## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,25|7,23|5,7]/* whitespace[25,28] ident[28,34] colon[34,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[28,39] name="bottom" name[28,34] value[36,39]
      value: Dimension[36,39] name="px" value=5 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  /* I am a comment */
  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{bottom:5px}
```

## prints {"mode":"copy"}: code

```
a {
 /* I am a comment */ 
 bottom: 5px;}
```
