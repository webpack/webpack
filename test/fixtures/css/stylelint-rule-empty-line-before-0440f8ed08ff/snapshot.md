## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,16] semicolon[16,17] whitespace[17,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,40] ident[40,41] whitespace[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] whitespace[49,50] ident[50,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] value[12,16]
      value: Ident[12,16] value="pink"
    rules[0]: QualifiedRule[21,37] block[23,37]
      prelude[0]: Ident[21,22] value="b"
      prelude[1]: Whitespace[22,23] value=" "
      declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
        value: Ident[31,34] value="red"
    rules[1]: QualifiedRule[40,57] block[42,57]
      prelude[0]: Ident[40,41] value="c"
      prelude[1]: Whitespace[41,42] value=" "
      declarations: Declaration[43,54] name="color" name[43,48] value[50,54]
        value: Ident[50,54] value="blue"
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
