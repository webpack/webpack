## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="font-face" name[1,10] block[10,30]
    declarations: Declaration[11,29] name="unicode-range" name[11,24] value[25,29]
      value: Ident[25,29] value="auto"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: auto;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:auto}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:auto}
```
