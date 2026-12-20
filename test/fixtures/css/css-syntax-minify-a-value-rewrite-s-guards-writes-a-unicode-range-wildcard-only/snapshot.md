## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,29]integer delim[29,30] delim[30,31] comma[31,32] ident[32,33] delim[33,34] delim[34,35] delim[35,36] comma[36,37] ident[37,38] dimension[38,46|38,43|43,46]integer comma[46,47] ident[47,48] dimension[48,52|48,50|50,52]integer comma[52,53] ident[53,54] number[54,57]integer dimension[57,60|57,59|59,60]integer right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="font-face" name[1,10] block[10,61]
    declarations: Declaration[11,60] name="unicode-range" name[11,24] value[25,60]
      value[0]: Ident[25,26] value="U"
      value[1]: Number[26,29] value=0 integer value[26,29]
      value[2]: Delim[29,30] value="?"
      value[3]: Delim[30,31] value="?"
      value[4]: Comma[31,32] value=","
      value[5]: Ident[32,33] value="U"
      value[6]: Delim[33,34] value="+"
      value[7]: Delim[34,35] value="?"
      value[8]: Delim[35,36] value="?"
      value[9]: Comma[36,37] value=","
      value[10]: Ident[37,38] value="U"
      value[11]: Dimension[38,46] name="-ff" value=1000 integer name[43,46] value[38,43]
      value[12]: Comma[46,47] value=","
      value[13]: Ident[47,48] value="U"
      value[14]: Dimension[48,52] name="-f" value=0 integer name[50,52] value[48,50]
      value[15]: Comma[52,53] value=","
      value[16]: Ident[53,54] value="U"
      value[17]: Number[54,57] value=10 integer value[54,57]
      value[18]: Dimension[57,60] name="f" value=-1 integer name[59,60] value[57,59]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  unicode-range: U+00??,U+??,U+1000-ff,U+0-f,U+10-1f;
}

```

## prints {"mode":"minify"}: code

```
@font-face{unicode-range:U+??,U+??,U+1000-ff,U+?,U+1?}
```

## prints {"mode":"copy"}: code

```
@font-face{unicode-range:U+00??,U+??,U+1000-ff,U+0-f,U+10-1f}
```
