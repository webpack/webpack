## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: QualifiedRule[7,14] block[9,14]
    prelude[0]: Delim[7,8] value="."
    prelude[1]: Ident[8,9] value="a"
    declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
  rules[2]: QualifiedRule[14,21] block[16,21]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    declarations: Declaration[17,20] name="x" name[17,18] value[19,20]
      value: Number[19,20] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
.b {
  x: 1;
}
.a {
  x: 1;
}
.b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a,.b{x:1}
```

## prints {"mode":"copy"}: code

```
.b{x:1}.a{x:1}.b{x:1}
```
