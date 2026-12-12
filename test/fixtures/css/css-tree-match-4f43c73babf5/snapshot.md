## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] delim[5,6] ident[6,8] comma[8,9] whitespace[9,10] ident[10,11] number[11,16]number dimension[16,21|16,18|18,21]integer comma[21,22] whitespace[22,23] ident[23,24] number[24,27]integer delim[27,28] delim[28,29] comma[29,30] whitespace[30,31] ident[31,32] delim[32,33] ident[33,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="p" name[2,3] value[4,42]
      value[0]: Ident[4,5] value="U"
      value[1]: Delim[5,6] value="+"
      value[2]: Ident[6,8] value="A5"
      value[3]: Comma[8,9] value=","
      value[4]: Whitespace[9,10] value=" "
      value[5]: Ident[10,11] value="U"
      value[6]: Number[11,16] value=4 value[11,16]
      value[7]: Dimension[16,21] name="FFF" value=-9 integer name[18,21] value[16,18]
      value[8]: Comma[21,22] value=","
      value[9]: Whitespace[22,23] value=" "
      value[10]: Ident[23,24] value="U"
      value[11]: Number[24,27] value=30 integer value[24,27]
      value[12]: Delim[27,28] value="?"
      value[13]: Delim[28,29] value="?"
      value[14]: Comma[29,30] value=","
      value[15]: Whitespace[30,31] value=" "
      value[16]: Ident[31,32] value="U"
      value[17]: Delim[32,33] value="+"
      value[18]: Ident[33,42] value="FF00-FF9F"
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+A5, U+4E00 -9FFF, U+30??, U+FF00-FF9F;
}
```

## prints {"mode":"minify"}: code

```
a{p:U+A5,U 4-9fff,U 30??,U+FF00-FF9F}
```

## prints {"mode":"copy"}: code

```
a{p:U+A5, U+4E00-9FFF, U+30??, U+FF00-FF9F}
```
