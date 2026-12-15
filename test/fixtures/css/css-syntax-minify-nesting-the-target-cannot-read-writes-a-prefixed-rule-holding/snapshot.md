## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] number[19,20]integer semicolon[20,21] delim[21,22] whitespace[22,23] delim[23,24] ident[24,29] left-curly-bracket[29,30] ident[30,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,38] block[14,38]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,20] name="top" name[15,18] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
      rules: QualifiedRule[21,37] block[29,37]
        prelude[0]: Delim[21,22] value="&"
        prelude[1]: Whitespace[22,23] value=" "
        prelude[2]: Delim[23,24] value="."
        prelude[3]: Ident[24,29] value="child"
        declarations: Declaration[30,36] name="left" name[30,34] value[35,36]
          value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    top: 0;
    & .child {
      left: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{top:0;& .child{left:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen{top:0}a:fullscreen{top:0}a:-webkit-full-screen .child{left:0}a:fullscreen .child{left:0}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{top:0;& .child{left:0}}}
```
