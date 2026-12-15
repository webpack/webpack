## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,11] block[4,11]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
        value: Number[9,10] value=0 integer value[9,10]
    rules[1]: QualifiedRule[11,22] block[13,22]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="y"
      declarations: Declaration[14,21] name="top" name[14,17] value[18,21]
        value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    rules[2]: QualifiedRule[22,31] block[24,31]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="z"
      declarations: Declaration[25,30] name="top" name[25,28] value[29,30]
        value: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    top: 0;
  }
  .y {
    top: 1px;
  }
  .z {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.x{top:0}.y{top:1px}.z{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .x{top:0}a .y{top:1px}a .z{top:0}
```

## prints {"mode":"copy"}: code

```
a{.x{top:0}.y{top:1px}.z{top:0}}
```
