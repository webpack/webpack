## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,21] block[14,21]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,20] name="top" name[15,18] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen{top:0}a:fullscreen{top:0}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{top:0}}
```
