## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,24] semicolon[24,25] whitespace[25,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] whitespace[57,58] ident[58,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,24] name="--custom-prop" name[5,18] value[20,24]
      value: Ident[20,24] value="pink"
    rules[0]: QualifiedRule[29,45] block[31,45]
      prelude[0]: Ident[29,30] value="b"
      prelude[1]: Whitespace[30,31] value=" "
      declarations: Declaration[32,42] name="color" name[32,37] value[39,42]
        value: Ident[39,42] value="red"
    rules[1]: QualifiedRule[48,65] block[50,65]
      prelude[0]: Ident[48,49] value="c"
      prelude[1]: Whitespace[49,50] value=" "
      declarations: Declaration[51,62] name="color" name[51,56] value[58,62]
        value: Ident[58,62] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: pink;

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
a{--custom-prop:pink;b{color:red}c{color:blue}}
```

## prints {"mode":"copy"}: code

```
a {
 --custom-prop: pink; 

 b {color: red; } 
 c {color: blue; }
}
```
