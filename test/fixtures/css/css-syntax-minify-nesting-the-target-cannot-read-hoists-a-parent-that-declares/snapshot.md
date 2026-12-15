## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] delim[8,9] colon[9,10] ident[10,20] left-curly-bracket[20,21] ident[21,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    rules: QualifiedRule[8,28] block[20,28]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Colon[9,10] value=":"
      prelude[2]: Ident[10,20] value="fullscreen"
      declarations: Declaration[21,27] name="left" name[21,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  &:fullscreen {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{top:0;&:fullscreen{left:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{top:0}a:-webkit-full-screen{left:0}a:fullscreen{left:0}
```

## prints {"mode":"copy"}: code

```
a{top:0;&:fullscreen{left:0}}
```
