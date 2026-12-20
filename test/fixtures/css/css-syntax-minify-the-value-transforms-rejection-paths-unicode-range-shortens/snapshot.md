## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,31]integer dimension[31,36|31,34|34,36]integer comma[36,37] ident[37,38] number[38,43]number dimension[43,48|43,45|45,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="font-face" name[1,10] block[10,49]
    declarations: Declaration[11,48] name="unicode-range" name[11,24] value[25,48]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,31] value=0 integer value[26,31]
      value[2]: Dimension[31,36] name="FF" value=0 integer name[34,36] value[31,34]
      value[3]: Comma[36,37] value=","
      value[4]: Ident[37,38] value="U"
      value[5]: Number[38,43] value=1 value[38,43]
      value[6]: Dimension[43,48] name="EFF" value=-1 integer name[45,48] value[43,45]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+0000-00FF,U+1E00-1EFF;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+??,U+1E??}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+0000-00FF,U+1E00-1EFF}
```
