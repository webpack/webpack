## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] delim[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="font-face" name[1,10] block[10,28]
    declarations: Declaration[11,27] name="unicode-range" name[11,24] value[25,27]
      value[0]: Ident[25,26] value="U"
      value[1]: Delim[26,27] value="+"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+}
```
