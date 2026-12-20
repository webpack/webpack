## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,31]number dimension[31,36|31,33|33,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="font-face" name[1,10] block[10,37]
    declarations: Declaration[11,36] name="unicode-range" name[11,24] value[25,36]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,31] value=1 value[26,31]
      value[2]: Dimension[31,36] name="EFE" value=-1 integer name[33,36] value[31,33]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+1E00-1EFE;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+1E00-1EFE}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+1E00-1EFE}
```
