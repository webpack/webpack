## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] number[19,20]integer semicolon[20,21] delim[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,34] block[14,34]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,20] name="top" name[15,18] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
      rules: QualifiedRule[21,33] block[25,33]
        prelude[0]: Delim[21,22] value="&"
        prelude[1]: Whitespace[22,23] value=" "
        prelude[2]: Delim[23,24] value="."
        prelude[3]: Ident[24,25] value="c"
        declarations: Declaration[26,32] name="left" name[26,30] value[31,32]
          value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    top: 0;
    & .c {
      left: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{top:0;& .c{left:0}}}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{top:0;& .c{left:0}}}
```
