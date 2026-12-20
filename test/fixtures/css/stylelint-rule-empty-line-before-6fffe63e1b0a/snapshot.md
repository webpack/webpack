## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,16] semicolon[16,17] whitespace[17,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] value[12,16]
      value: Ident[12,16] value="pink"
    rules[0]: QualifiedRule[20,36] block[22,36]
      prelude[0]: Ident[20,21] value="b"
      prelude[1]: Whitespace[21,22] value=" "
      declarations: Declaration[23,33] name="color" name[23,28] value[30,33]
        value: Ident[30,33] value="red"
    rules[1]: QualifiedRule[39,56] block[41,56]
      prelude[0]: Ident[39,40] value="c"
      prelude[1]: Whitespace[40,41] value=" "
      declarations: Declaration[42,53] name="color" name[42,47] value[49,53]
        value: Ident[49,53] value="blue"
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
