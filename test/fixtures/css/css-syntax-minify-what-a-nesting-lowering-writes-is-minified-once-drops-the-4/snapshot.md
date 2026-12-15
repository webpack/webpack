## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer semicolon[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="t"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
    rules: QualifiedRule[9,18] block[11,18]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="t"
      declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
        value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
.t {
  top: 0;
  .t {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.t{top:0;.t{top:0}}
```

## prints {"mode":"copy"}: code

```
.t{top:0;.t{top:0}}
```
