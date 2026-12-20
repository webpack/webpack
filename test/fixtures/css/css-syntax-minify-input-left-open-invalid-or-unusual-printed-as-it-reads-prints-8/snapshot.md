## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,13] right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,14] block[4,14]
      prelude: Ident[3,4] value="a"
      declarations: Declaration[5,8] name="b" name[5,6] value[7,8]
        value: Number[7,8] value=1 integer value[7,8]
    rules[1]: QualifiedRule[14,24] block[15,24]
      prelude: Ident[14,15] value="a"
      declarations[0]: Declaration[16,19] name="b" name[16,17] value[18,19]
        value: Number[18,19] value=1 integer value[18,19]
      declarations[1]: Declaration[20,23] name="b" name[20,21] value[22,23]
        value: Number[22,23] value=1 integer value[22,23]
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.p {
  a {
    b: 1;
    b\:1;
  }
  a {
    b: 1;
    b: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{a{b\:1}a{b:1}}
```

## prints {"mode":"copy"}: code

```
.p{a{b:1;b\:1}a{b:1;b:1}}
```
