## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] delim[15,16] whitespace[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,28] block[14,28]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      rules: QualifiedRule[15,27] block[19,27]
        prelude[0]: Delim[15,16] value="&"
        prelude[1]: Whitespace[16,17] value=" "
        prelude[2]: Delim[17,18] value="."
        prelude[3]: Ident[18,19] value="c"
        declarations: Declaration[20,26] name="left" name[20,24] value[25,26]
          value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    & .c {
      left: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{& .c{left:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen .c{left:0}a:fullscreen .c{left:0}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{& .c{left:0}}}
```
