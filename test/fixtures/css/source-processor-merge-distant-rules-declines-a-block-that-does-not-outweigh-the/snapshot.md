## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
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
  rules[2]: QualifiedRule[25,42] block[31,42]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,31] value="xxxxx"
    declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
      value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  margin: 0;
}
.xxxxx {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{margin:0}.xxxxx{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}.b{margin:0}.xxxxx{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{margin:0}.xxxxx{color:red}
```
