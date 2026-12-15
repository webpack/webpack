## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] dimension[11,14|11,12|12,14]integer right-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,34] colon[34,35] dimension[35,38|35,36|36,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,14] name="row-gap" name[3,10] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
  rules[1]: QualifiedRule[15,24] block[17,24]
    prelude[0]: Delim[15,16] value="."
    prelude[1]: Ident[16,17] value="b"
    declarations: Declaration[18,23] name="gap" name[18,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
  rules[2]: QualifiedRule[24,39] block[26,39]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,26] value="c"
    declarations: Declaration[27,38] name="row-gap" name[27,34] value[35,38]
      value: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
```

## prints {"mode":"beautify"}: code

```
.a {
  row-gap: 1px;
}
.b {
  gap: 0;
}
.c {
  row-gap: 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{row-gap:1px}.b{gap:0}.c{row-gap:1px}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{row-gap:1px}.b{gap:0}.c{row-gap:1px}
```

## prints {"mode":"copy"}: code

```
.a{row-gap:1px}.b{gap:0}.c{row-gap:1px}
```
