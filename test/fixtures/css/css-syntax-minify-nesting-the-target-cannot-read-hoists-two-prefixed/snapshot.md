## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] delim[21,22] colon[22,23] ident[23,31] left-curly-bracket[31,32] ident[32,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,21] block[14,21]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,20] name="top" name[15,18] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
    rules[1]: QualifiedRule[21,38] block[31,38]
      prelude[0]: Delim[21,22] value="&"
      prelude[1]: Colon[22,23] value=":"
      prelude[2]: Ident[23,31] value="autofill"
      declarations: Declaration[32,37] name="top" name[32,35] value[36,37]
        value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    top: 0;
  }
  &:autofill {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{top:0}&:autofill{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen{top:0}a:fullscreen{top:0}a:-webkit-autofill{top:0}a:autofill{top:0}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{top:0}&:autofill{top:0}}
```
