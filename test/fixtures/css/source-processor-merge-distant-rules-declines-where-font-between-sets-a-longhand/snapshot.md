## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,24] colon[24,25] dimension[25,29|25,27|27,29]integer whitespace[29,30] ident[30,35] right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,50] colon[50,51] number[51,52]integer right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,16] name="line-height" name[3,14] value[15,16]
      value: Number[15,16] value=2 integer value[15,16]
  rules[1]: QualifiedRule[17,36] block[19,36]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="b"
    declarations: Declaration[20,35] name="font" name[20,24] value[25,35]
      value[0]: Dimension[25,29] name="px" value=12 integer name[27,29] value[25,27]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Ident[30,35] value="serif"
  rules[2]: QualifiedRule[36,53] block[38,53]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="c"
    declarations: Declaration[39,52] name="line-height" name[39,50] value[51,52]
      value: Number[51,52] value=2 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
.a {
  line-height: 2;
}
.b {
  font: 12px serif;
}
.c {
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{line-height:2}.b{font:12px serif}.c{line-height:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{line-height:2}.b{font:12px serif}.c{line-height:2}
```

## prints {"mode":"copy"}: code

```
.a{line-height:2}.b{font:12px serif}.c{line-height:2}
```
