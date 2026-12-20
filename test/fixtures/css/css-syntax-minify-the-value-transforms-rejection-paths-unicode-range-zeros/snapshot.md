## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,29]integer delim[29,30] delim[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="font-face" name[1,10] block[10,32]
    declarations: Declaration[11,31] name="unicode-range" name[11,24] value[25,31]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,29] value=0 integer value[26,29]
      value[2]: Delim[29,30] value="?"
      value[3]: Delim[30,31] value="?"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+00??;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+??}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+00??}
```
