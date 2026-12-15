## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,32] colon[32,33] number[33,34]integer delim[34,35] number[35,36]integer delim[36,37] number[37,38]integer delim[38,39] number[39,40]integer right-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,58] colon[58,59] number[59,60]integer right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,19] name="grid-row-start" name[3,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
  rules[1]: QualifiedRule[20,41] block[22,41]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="b"
    declarations: Declaration[23,40] name="grid-area" name[23,32] value[33,40]
      value[0]: Number[33,34] value=2 integer value[33,34]
      value[1]: Delim[34,35] value="/"
      value[2]: Number[35,36] value=2 integer value[35,36]
      value[3]: Delim[36,37] value="/"
      value[4]: Number[37,38] value=2 integer value[37,38]
      value[5]: Delim[38,39] value="/"
      value[6]: Number[39,40] value=2 integer value[39,40]
  rules[2]: QualifiedRule[41,61] block[43,61]
    prelude[0]: Delim[41,42] value="."
    prelude[1]: Ident[42,43] value="c"
    declarations: Declaration[44,60] name="grid-row-start" name[44,58] value[59,60]
      value: Number[59,60] value=1 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-row-start: 1;
}
.b {
  grid-area: 2/2/2/2;
}
.c {
  grid-row-start: 1;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-row-start:1}.b{grid-area:2/2/2/2}.c{grid-row-start:1}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{grid-row-start:1}.b{grid-area:2/2/2/2}.c{grid-row-start:1}
```

## prints {"mode":"copy"}: code

```
.a{grid-row-start:1}.b{grid-area:2/2/2/2}.c{grid-row-start:1}
```
