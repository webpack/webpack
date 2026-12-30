## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,28] right-curly-bracket[28,29] ident[29,32] colon[32,33] number[33,34]integer semicolon[34,35] ident[35,40] colon[40,41] ident[41,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    declarations: Declaration[3,10] name="top" name[3,6] value[7,10]
      value: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
  rules[1]: QualifiedRule[11,47] block[13,47]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="y"
    rules: QualifiedRule[14,29] block[16,29]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="y"
      declarations: Declaration[17,28] name="color" name[17,22] value[23,28]
        value: Ident[23,28] value="olive"
    declarations[0]: Declaration[29,34] name="--c" name[29,32] value[33,34]
      value: Number[33,34] value=1 integer value[33,34]
    declarations[1]: Declaration[35,46] name="color" name[35,40] value[41,46]
      value: Ident[41,46] value="olive"
```

## prints {"mode":"beautify"}: code

```
.z {
  top: 1px;
}
.y {
  .y {
    color: olive;
  }
  --c: 1;
  color: olive;
}

```

## prints {"mode":"minify"}: code

```
.z{top:1px}.y{.y{color:olive}--c:1;color:olive}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.z{top:1px}.y .y{color:olive}.y{--c:1;color:olive}
```

## prints {"mode":"copy"}: code

```
.z{top:1px}.y{.y{color:olive}--c:1;color:olive}
```
