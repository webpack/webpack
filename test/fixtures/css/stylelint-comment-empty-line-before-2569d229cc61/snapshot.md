## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,34|19,32|17,19]/* whitespace[34,35] ident[35,38] colon[38,39] whitespace[39,40] number[40,41]integer semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[35,41] name="top" name[35,38] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /*at-end-ignore*/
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
/*at-end-ignore*/
top: 0;
}
```
