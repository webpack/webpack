## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,31|19,29|17,19]/* whitespace[31,33] ident[33,36] colon[36,37] whitespace[37,38] number[38,39]integer semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[33,39] name="top" name[33,36] value[38,39]
      value: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /** comment */

  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;top:0}
```

## prints {"mode":"copy"}: code

```
a { color: pink;
/** comment */

top: 0; }
```
