## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,28] number[28,33]integer dimension[33,38|33,36|36,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="font-face" name[1,10] block[10,39]
    declarations: Declaration[11,38] name="unicode-range" name[11,24] value[25,38]
      value[0]: Ident[25,28] value="U"
      value[1]: Number[28,33] value=25 integer value[28,33]
      value[2]: Dimension[33,38] name="FF" value=0 integer name[36,38] value[33,36]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: \55+0025-00FF;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:\55+0025-00FF}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@font-face{unicode-range:\55+0025-00FF}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:\55+0025-00FF}
```
