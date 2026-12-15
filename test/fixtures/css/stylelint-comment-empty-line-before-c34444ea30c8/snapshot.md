## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,50|19,48|17,19]/* whitespace[50,51] ident[51,54] colon[54,55] whitespace[55,56] number[56,57]integer semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[51,57] name="top" name[51,54] value[56,57]
      value: Number[56,57] value=0 integer value[56,57]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /* stylelint-disable something */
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
/* stylelint-disable something */
top: 0;
}
```
