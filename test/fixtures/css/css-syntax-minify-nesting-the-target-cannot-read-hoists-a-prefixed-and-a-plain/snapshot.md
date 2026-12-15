## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] colon[19,20] ident[20,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,18] block[11,18]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,11] value="defined"
      declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
        value: Number[16,17] value=0 integer value[16,17]
    rules[1]: QualifiedRule[18,37] block[30,37]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Colon[19,20] value=":"
      prelude[2]: Ident[20,30] value="fullscreen"
      declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  &:defined {
    top: 0;
  }
  &:fullscreen {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:defined{top:0}&:fullscreen{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:defined{top:0}a:-webkit-full-screen{top:0}a:fullscreen{top:0}
```

## prints {"mode":"copy"}: code

```
a{&:defined{top:0}&:fullscreen{top:0}}
```
