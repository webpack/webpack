## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="layer" name[1,6] block[8,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,16] block[11,16]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,15] name="x" name[12,13] value[14,15]
        value: Number[14,15] value=1 integer value[14,15]
    rules[1]: QualifiedRule[16,23] block[18,23]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="b"
      declarations: Declaration[19,22] name="y" name[19,20] value[21,22]
        value: Number[21,22] value=2 integer value[21,22]
    rules[2]: QualifiedRule[23,30] block[25,30]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="a"
      declarations: Declaration[26,29] name="x" name[26,27] value[28,29]
        value: Number[28,29] value=1 integer value[28,29]
    rules[3]: QualifiedRule[30,37] block[32,37]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="b"
      declarations: Declaration[33,36] name="y" name[33,34] value[35,36]
        value: Number[35,36] value=2 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@layer x {
  .a {
    x: 1;
  }
  .b {
    y: 2;
  }
  .a {
    x: 1;
  }
  .b {
    y: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{.a{x:1}.b{y:2}}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@layer x{.a{x:1}.b{y:2}}
```

## prints {"mode":"copy"}: code

```
@layer x{.a{x:1}.b{y:2}.a{x:1}.b{y:2}}
```
