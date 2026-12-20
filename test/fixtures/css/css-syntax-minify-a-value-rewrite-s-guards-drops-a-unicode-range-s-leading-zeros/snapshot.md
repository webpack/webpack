## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="font-face" name[1,10] block[10,32]
    declarations: Declaration[11,31] name="unicode-range" name[11,24] value[25,31]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,31] value=25 integer value[26,31]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0025;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+25}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+0025}
```
