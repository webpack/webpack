## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,45|19,43|17,19]/* whitespace[45,46] ident[46,49] colon[49,50] whitespace[50,51] number[51,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[46,52] name="top" name[46,49] value[51,52]
      value: Number[51,52] value=0 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /* string-ignored-comment */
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
/* string-ignored-comment */
top: 0;
}
```
