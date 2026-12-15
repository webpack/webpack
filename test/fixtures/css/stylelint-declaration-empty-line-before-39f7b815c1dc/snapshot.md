## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,25|7,23|5,7]/* whitespace[25,29] ident[29,35] colon[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer semicolon[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[29,40] name="bottom" name[29,35] value[37,40]
      value: Dimension[37,40] name="px" value=5 integer name[38,40] value[37,38]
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
