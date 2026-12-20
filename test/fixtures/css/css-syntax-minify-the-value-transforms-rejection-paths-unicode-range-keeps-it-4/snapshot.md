## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,28]integer dimension[28,35|28,31|31,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="font-face" name[1,10] block[10,36]
    declarations: Declaration[11,35] name="unicode-range" name[11,24] value[25,35]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,28] value=0 integer value[26,28]
      value[2]: Dimension[28,35] name="FFFF" value=-10 integer name[31,35] value[28,31]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0-10FFFF;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+0-10FFFF}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+0-10FFFF}
```
