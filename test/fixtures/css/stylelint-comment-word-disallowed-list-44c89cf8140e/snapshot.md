## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,30|19,28|17,19]/* whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[31,37] name="top" name[31,34] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink; /* comment */
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;top:0}
```

## prints {"mode":"copy"}: code

```
a { color: pink; /* comment */
top: 0; }
```
