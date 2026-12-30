## tokenizes: tokens

```
delim[0,1] ident[1,2] left-square-bracket[2,3] ident[3,4] delim[4,5] number[5,6]integer right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] delim[14,15] ident[15,16] delim[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,14] block[7,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: SimpleBlock[2,7] value="["
      value[0]: Ident[3,4] value="x"
      value[1]: Delim[4,5] value="="
      value[2]: Number[5,6] value=1 integer value[5,6]
    declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
  rules[1]: QualifiedRule[14,26] block[19,26]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    prelude[2]: Delim[16,17] value=">"
    prelude[3]: Delim[17,18] value="."
    prelude[4]: Ident[18,19] value="c"
    declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
.a[x=1] {
  top: 0;
}
.b > .c {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a[x=1]{top:0}.b>.c{top:0}
```

## prints {"mode":"copy"}: code

```
.a[x=1]{top:0}.b>.c{top:0}
```
