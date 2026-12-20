## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,16] semicolon[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] whitespace[45,46] ident[46,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] value[12,16]
      value: Ident[12,16] value="pink"
    rules[0]: QualifiedRule[18,34] block[20,34]
      prelude[0]: Ident[18,19] value="b"
      prelude[1]: Whitespace[19,20] value=" "
      declarations: Declaration[21,31] name="color" name[21,26] value[28,31]
        value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[36,53] block[38,53]
      prelude[0]: Ident[36,37] value="c"
      prelude[1]: Whitespace[37,38] value=" "
      declarations: Declaration[39,50] name="color" name[39,44] value[46,50]
        value: Ident[46,50] value="blue"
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
 color: pink; b {color: red; }
 c {color: blue; }
}
```
