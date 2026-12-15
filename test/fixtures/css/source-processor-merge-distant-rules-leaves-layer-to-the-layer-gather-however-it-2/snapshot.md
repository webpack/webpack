## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] at-keyword[33,39|34,39] left-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,21] name="layer" name[1,6] block[6,21]
    rules: QualifiedRule[7,20] block[9,20]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,9] value="a"
      declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
        value: Ident[16,19] value="red"
  rules[1]: QualifiedRule[21,33] block[23,33]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    declarations: Declaration[24,32] name="margin" name[24,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
  rules[2]: AtRule[33,55] name="layer" name[34,39] block[39,55]
    rules: QualifiedRule[40,54] block[42,54]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="c"
      declarations: Declaration[43,53] name="color" name[43,48] value[49,53]
        value: Ident[49,53] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer {
  .a {
    color: red;
  }
}
.b {
  margin: 0;
}
@layer {
  .c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{.a{color:red}}.b{margin:0}@layer{.c{color:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@layer{.a{color:red}}.b{margin:0}@layer{.c{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer{.a{color:red}}.b{margin:0}@layer{.c{color:blue}}
```
