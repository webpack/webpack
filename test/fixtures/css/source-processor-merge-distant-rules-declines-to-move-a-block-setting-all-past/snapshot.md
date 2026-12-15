## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] ident[7,12] right-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] ident[32,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="all" name[3,6] value[7,12]
      value: Ident[7,12] value="unset"
  rules[1]: QualifiedRule[13,25] block[14,25]
    prelude: Ident[13,14] value="p"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
  rules[2]: QualifiedRule[25,38] block[27,38]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="b"
    declarations: Declaration[28,37] name="all" name[28,31] value[32,37]
      value: Ident[32,37] value="unset"
```

## prints {"mode":"beautify"}: code

```
.a {
  all: unset;
}
p {
  color: red;
}
.b {
  all: unset;
}

```

## prints {"mode":"minify"}: code

```
.a{all:unset}p{color:red}.b{all:unset}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{all:unset}p{color:red}.b{all:unset}
```

## prints {"mode":"copy"}: code

```
.a{all:unset}p{color:red}.b{all:unset}
```
