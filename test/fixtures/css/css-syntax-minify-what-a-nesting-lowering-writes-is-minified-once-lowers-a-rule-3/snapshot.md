## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer semicolon[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="v"
    rules[0]: QualifiedRule[3,12] block[5,12]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="w"
      declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
        value: Number[10,11] value=0 integer value[10,11]
    rules[1]: QualifiedRule[18,27] block[20,27]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="x"
      declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
    declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
.v {
  .w {
    top: 0;
  }
  top: 0;
  .x {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.v{.w{top:0}top:0;.x{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.v{.w{top:0}top:0;.x{top:0}}
```

## prints {"mode":"copy"}: code

```
.v{.w{top:0}top:0;.x{top:0}}
```
