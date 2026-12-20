## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,28] colon[28,29] number[29,30]integer whitespace[30,31] ident[31,35] right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,17] name="column-count" name[3,15] value[16,17]
      value: Number[16,17] value=2 integer value[16,17]
  rules[1]: QualifiedRule[18,36] block[20,36]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="b"
    declarations: Declaration[21,35] name="columns" name[21,28] value[29,35]
      value[0]: Number[29,30] value=3 integer value[29,30]
      value[1]: Whitespace[30,31] value=" "
      value[2]: Ident[31,35] value="auto"
  rules[2]: QualifiedRule[36,54] block[38,54]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="c"
    declarations: Declaration[39,53] name="column-count" name[39,51] value[52,53]
      value: Number[52,53] value=2 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  column-count: 2;
}
.b {
  columns: 3 auto;
}
.c {
  column-count: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{column-count:2}.b{columns:3 auto}.c{column-count:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{column-count:2}.b{columns:3 auto}.c{column-count:2}
```

## prints {"mode":"copy"}: code

```
.a{column-count:2}.b{columns:3 auto}.c{column-count:2}
```
