## tokenizes: tokens

```
ident[0,3] colon[3,4] whitespace[4,5] number[5,6]integer semicolon[6,7] whitespace[7,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,17] ident[17,20] colon[20,21] whitespace[21,22] number[22,23]integer semicolon[23,24] whitespace[24,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,41] ident[41,46] colon[46,47] whitespace[47,48] number[48,49]integer semicolon[49,50] whitespace[50,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,58] block[11,58]
    prelude[0]: Ident[0,3] value="one"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Number[5,6] value=1 integer value[5,6]
    prelude[4]: Semicolon[6,7] value=";"
    prelude[5]: Whitespace[7,9] value="\n\n"
    prelude[6]: Ident[9,10] value="a"
    prelude[7]: Whitespace[10,11] value=" "
    declarations: Declaration[17,23] name="two" name[17,20] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
    rules: QualifiedRule[29,56] block[31,56]
      prelude[0]: Ident[29,30] value="b"
      prelude[1]: Whitespace[30,31] value=" "
      declarations: Declaration[41,49] name="three" name[41,46] value[48,49]
        value: Number[48,49] value=3 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
one: 1; a {
  two: 2;
  b {
    three: 3;
  }
}

```

## prints {"mode":"minify"}: code

```
one: 1;a{two:2;b{three:3}}
```

## prints {"mode":"copy"}: code

```
one: 1;

a {
    two: 2;
    b {
        three: 3;
    }
}

```
