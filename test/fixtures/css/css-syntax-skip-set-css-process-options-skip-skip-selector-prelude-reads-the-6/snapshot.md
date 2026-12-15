## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,14] whitespace[14,15] delim[15,16] ident[16,17] whitespace[17,18] delim[18,19] ident[19,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] dimension[30,33|30,31|31,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[21,34] block[23,34]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="e"
    declarations: Declaration[24,33] name="width" name[24,29] value[30,33]
      value: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
```

## parses: errors

```
warning[20,21]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  .b .c .d;
}
.e {
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.b .c .d}.e{width:1px}
```

## prints {"mode":"copy"}: code

```
a{color:red;.b .c .d}.e{width:1px}
```
