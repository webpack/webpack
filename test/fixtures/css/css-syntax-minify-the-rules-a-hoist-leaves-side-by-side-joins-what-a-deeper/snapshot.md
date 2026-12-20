## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,24] block[4,24]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="b"
      rules[0]: QualifiedRule[5,14] block[7,14]
        prelude[0]: Delim[5,6] value="."
        prelude[1]: Ident[6,7] value="c"
        declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
          value: Number[12,13] value=0 integer value[12,13]
      rules[1]: QualifiedRule[14,23] block[16,23]
        prelude[0]: Delim[14,15] value="."
        prelude[1]: Ident[15,16] value="d"
        declarations: Declaration[17,22] name="top" name[17,20] value[21,22]
          value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  .b {
    .c {
      top: 0;
    }
    .d {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{.b{.c,.d{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .b .c,a .b .d{top:0}
```

## prints {"mode":"copy"}: code

```
a{.b{.c{top:0}.d{top:0}}}
```
