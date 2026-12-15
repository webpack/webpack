## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,43|19,41|17,19]/* whitespace[43,44] ident[44,47] colon[47,48] whitespace[48,49] number[49,50]integer semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[44,50] name="top" name[44,47] value[49,50]
      value: Number[49,50] value=0 integer value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /*string-ignored-comment*/
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;top:0}
```

## prints {"mode":"copy"}: code

```
a {
color: pink;
/*string-ignored-comment*/
top: 0;
}
```
