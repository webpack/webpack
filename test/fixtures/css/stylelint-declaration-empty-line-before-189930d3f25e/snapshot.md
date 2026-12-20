## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] comment[3,23|5,21|3,5]/* whitespace[23,27] ident[27,33] colon[33,34] whitespace[34,35] dimension[35,38|35,36|36,38]integer semicolon[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[27,38] name="bottom" name[27,33] value[35,38]
      value: Dimension[35,38] name="px" value=5 integer name[36,38] value[35,36]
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
a {/* I am a comment */ 

 bottom: 5px;}
```
