## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,28]integer dimension[28,31|28,30|30,31]integer comma[31,32] ident[32,33] dimension[33,39|33,36|36,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="font-face" name[1,10] block[10,40]
    declarations: Declaration[11,39] name="unicode-range" name[11,24] value[25,39]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,28] value=0 integer value[26,28]
      value[2]: Dimension[28,31] name="F" value=-7 integer name[30,31] value[28,30]
      value[3]: Comma[31,32] value=","
      value[4]: Ident[32,33] value="U"
      value[5]: Dimension[33,39] name="-FF" value=80 integer name[36,39] value[33,36]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0-7F,U+80-FF;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+0-7F,U+80-FF}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+0-7F,U+80-FF}
```
