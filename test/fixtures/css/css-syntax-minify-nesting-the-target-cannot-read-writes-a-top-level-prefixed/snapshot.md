## tokenizes: tokens

```
colon[0,1] ident[1,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer semicolon[17,18] delim[18,19] whitespace[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[11,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="fullscreen"
    declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    rules: QualifiedRule[18,30] block[22,30]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Whitespace[19,20] value=" "
      prelude[2]: Delim[20,21] value="."
      prelude[3]: Ident[21,22] value="c"
      declarations: Declaration[23,29] name="left" name[23,27] value[28,29]
        value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
:fullscreen {
  top: 0;
  & .c {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
:fullscreen{top:0;& .c{left:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:-webkit-full-screen{top:0}:fullscreen{top:0}:-webkit-full-screen .c{left:0}:fullscreen .c{left:0}
```

## prints {"mode":"copy"}: code

```
:fullscreen{top:0;& .c{left:0}}
```
