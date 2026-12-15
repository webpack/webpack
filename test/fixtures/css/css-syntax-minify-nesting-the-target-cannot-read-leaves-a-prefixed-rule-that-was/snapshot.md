## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[12,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="fullscreen"
    declarations: Declaration[13,18] name="top" name[13,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a:fullscreen {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:fullscreen{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen{top:0}a:fullscreen{top:0}
```

## prints {"mode":"copy"}: code

```
a:fullscreen{top:0}
```
