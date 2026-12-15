## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,18] comment[18,32|20,30|18,20]/* whitespace[32,36] ident[36,39] colon[39,40] whitespace[40,41] number[41,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[36,42] name="top" name[36,39] value[41,42]
      value: Number[41,42] value=0 integer value[41,42]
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
"a { color: pink;\r\n/** comment */\r\n\r\ntop: 0; }"
```
