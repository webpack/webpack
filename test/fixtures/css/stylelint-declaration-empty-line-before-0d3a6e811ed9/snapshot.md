## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] comment[3,23|5,21|3,5]/* whitespace[23,26] ident[26,32] colon[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[26,37] name="bottom" name[26,32] value[34,37]
      value: Dimension[34,37] name="px" value=5 integer name[35,37] value[34,35]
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
