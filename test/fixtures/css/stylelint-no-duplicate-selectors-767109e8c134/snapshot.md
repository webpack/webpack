## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] right-curly-bracket[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,21] comma[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,15] block[4,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,12] name="top" name[6,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
  rules[1]: QualifiedRule[16,43] block[18,43]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Whitespace[17,18] value=" "
    rules: QualifiedRule[20,41] block[25,41]
      prelude[0]: Ident[20,21] value="b"
      prelude[1]: Comma[21,22] value=","
      prelude[2]: Whitespace[22,23] value=" "
      prelude[3]: Ident[23,24] value="c"
      prelude[4]: Whitespace[24,25] value=" "
      declarations: Declaration[27,38] name="color" name[27,32] value[34,38]
        value: Ident[34,38] value="pink"
```

## prints {"mode":"beautify"}: code

```
a b {
  top: 0;
}
a {
  b,
  c {
    color: pink;
  }
}

```

## prints {"mode":"minify"}: code

```
a b{top:0}a{b,c{color:pink}}
```

## prints {"mode":"copy"}: code

```
a b { top: 0; } a { b, c { color: pink; } }
```
