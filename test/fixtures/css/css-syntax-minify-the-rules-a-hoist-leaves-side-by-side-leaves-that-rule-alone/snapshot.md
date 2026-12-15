## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="left" name[2,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
    rules[0]: QualifiedRule[9,18] block[11,18]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="x"
      declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
        value: Number[16,17] value=0 integer value[16,17]
    rules[1]: QualifiedRule[18,27] block[20,27]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="y"
      declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  left: 0;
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
a{left:0;.x,.y{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{left:0}a .x,a .y{top:0}
```

## prints {"mode":"copy"}: code

```
a{left:0;.x{top:0}.y{top:0}}
```
