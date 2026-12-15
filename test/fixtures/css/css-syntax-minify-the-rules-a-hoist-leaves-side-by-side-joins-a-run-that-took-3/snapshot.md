## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer semicolon[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="b"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,35] block[9,35]
    prelude: Ident[8,9] value="a"
    declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
    rules[0]: QualifiedRule[16,25] block[18,25]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="x"
      declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
    rules[1]: QualifiedRule[25,34] block[27,34]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="y"
      declarations: Declaration[28,33] name="top" name[28,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
b {
  top: 0;
}
a {
  top: 0;
  .x {
    top: 0;
  }
  .y {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
b{top:0}a{top:0;.x,.y{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a,a .x,a .y,b{top:0}
```

## prints {"mode":"copy"}: code

```
b{top:0}a{top:0;.x{top:0}.y{top:0}}
```
