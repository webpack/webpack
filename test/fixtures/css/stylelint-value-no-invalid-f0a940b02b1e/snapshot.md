## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,26] colon[26,27] whitespace[27,28] ident[28,29] number[29,34]integer dimension[34,39|34,37|37,39]integer semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="font-face" name[1,10] block[11,42]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,39] name="unicode-range" name[13,26] value[28,39]
      value[0]: Ident[28,29] value="U"
      value[1]: Number[29,34] value=25 integer value[29,34]
      value[2]: Dimension[34,39] name="FF" value=0 integer name[37,39] value[34,37]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0025-00FF;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+25-FF}
```

## prints {"mode":"copy"}: code

```
@font-face { unicode-range: U+0025-00FF; }
```
