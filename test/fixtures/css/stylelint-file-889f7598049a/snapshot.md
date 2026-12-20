## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] number[12,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] whitespace[16,17] delim[17,18] ident[18,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,13] name="top" name[7,10] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
  rules[1]: QualifiedRule[17,36] block[22,36]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,21] value="foo"
    prelude[2]: Whitespace[21,22] value=" "
    declarations: Declaration[24,33] name="bottom" name[24,30] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
.foo {
  top: 0;
}
.foo {
  bottom: 0;
}

```

## prints {"mode":"minify"}: code

```
.foo{top:0;bottom:0}
```

## prints {"mode":"copy"}: code

```
.foo { top: 0; }
.foo { bottom: 0; }

```
