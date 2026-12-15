## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,28]integer delim[28,29] delim[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="font-face" name[1,10] block[10,31]
    declarations: Declaration[11,30] name="unicode-range" name[11,24] value[25,30]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,28] value=4 integer value[26,28]
      value[2]: Delim[28,29] value="?"
      value[3]: Delim[29,30] value="?"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+4??;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+4??}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+4??}
```
