## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,38|19,36|17,19]/* whitespace[38,39] ident[39,42] colon[42,43] whitespace[43,44] number[44,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[39,45] name="top" name[39,42] value[44,45]
      value: Number[44,45] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /* ignore-at-start */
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
/* ignore-at-start */
top: 0;
}
```
