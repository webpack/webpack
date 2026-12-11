## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] ident[15,18] colon[18,19] whitespace[19,20] url[20,25|24,24] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,28] name="font-face" name[1,10] block[11,28]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[15,25] name="src" name[15,18] value[20,25]
      value: Url[20,25] value[24,24]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  src: url();
}
```

## prints {"mode":"minify"}: code

```
@font-face{src:url()}
```

## prints {"mode":"copy"}: code

```
@font-face {
  src: url();
}

```
