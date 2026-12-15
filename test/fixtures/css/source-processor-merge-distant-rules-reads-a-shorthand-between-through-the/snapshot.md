## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] ident[36,41] whitespace[41,42] ident[42,45] right-curly-bracket[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,65] colon[65,66] number[66,67]integer right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,21] name="border-top-width" name[3,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[1]: QualifiedRule[22,46] block[24,46]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    declarations: Declaration[25,45] name="border" name[25,31] value[32,45]
      value[0]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
      value[1]: Whitespace[35,36] value=" "
      value[2]: Ident[36,41] value="solid"
      value[3]: Whitespace[41,42] value=" "
      value[4]: Ident[42,45] value="red"
  rules[2]: QualifiedRule[46,68] block[48,68]
    prelude[0]: Delim[46,47] value="."
    prelude[1]: Ident[47,48] value="c"
    declarations: Declaration[49,67] name="border-top-width" name[49,65] value[66,67]
      value: Number[66,67] value=0 integer value[66,67]
```

## prints {"mode":"beautify"}: code

```
.a {
  border-top-width: 0;
}
.b {
  border: 1px solid red;
}
.c {
  border-top-width: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{border-top-width:0}.b{border:1px solid red}.c{border-top-width:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{border-top-width:0}.b{border:1px solid red}.c{border-top-width:0}
```

## prints {"mode":"copy"}: code

```
.a{border-top-width:0}.b{border:1px solid red}.c{border-top-width:0}
```
