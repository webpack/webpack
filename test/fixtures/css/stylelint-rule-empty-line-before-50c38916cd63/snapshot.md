## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,16] semicolon[16,17] whitespace[17,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] whitespace[46,47] ident[47,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] value[12,16]
      value: Ident[12,16] value="pink"
    rules[0]: QualifiedRule[19,35] block[21,35]
      prelude[0]: Ident[19,20] value="b"
      prelude[1]: Whitespace[20,21] value=" "
      declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
        value: Ident[29,32] value="red"
    rules[1]: QualifiedRule[37,54] block[39,54]
      prelude[0]: Ident[37,38] value="c"
      prelude[1]: Whitespace[38,39] value=" "
      declarations: Declaration[40,51] name="color" name[40,45] value[47,51]
        value: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  b {
    color: red;
  }
  c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;b{color:red}c{color:blue}}
```

## prints {"mode":"copy"}: code

```
a {
 color: pink;
 b {color: red; }
 c {color: blue; }
}
```
