## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,36|19,34|17,19]/* whitespace[36,37] ident[37,40] colon[40,41] whitespace[41,42] number[42,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[37,43] name="top" name[37,40] value[42,43]
      value: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /* at-end-ignore */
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
/* at-end-ignore */
top: 0;
}
```
