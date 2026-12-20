## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer semicolon[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    rules: QualifiedRule[8,27] block[10,27]
      prelude[0]: Delim[8,9] value="."
      prelude[1]: Ident[9,10] value="b"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
      rules: QualifiedRule[17,26] block[19,26]
        prelude[0]: Delim[17,18] value="."
        prelude[1]: Ident[18,19] value="c"
        declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
          value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  .b {
    top: 0;
    .c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{top:0;.b{top:0;.c{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a,a .b,a .b .c{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0;.b{top:0;.c{top:0}}}
```
