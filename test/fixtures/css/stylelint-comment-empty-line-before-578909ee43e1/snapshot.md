## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,18] comment[18,32|20,30|18,20]/* whitespace[32,34] ident[34,37] colon[37,38] whitespace[38,39] number[39,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[34,40] name="top" name[34,37] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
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
"a { color: pink;\r\n/** comment */\r\ntop: 0; }"
```
