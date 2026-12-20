## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,25] block[15,25]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,24] name="margin" name[16,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
  rules[2]: QualifiedRule[25,41] block[30,41]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,30] value="xxxx"
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  margin: 0;
}
.xxxx {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{margin:0}.xxxx{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a,.xxxx{color:red}.b{margin:0}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{margin:0}.xxxx{color:red}
```
