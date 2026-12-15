## tokenizes: tokens

```
at-keyword[0,2|1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,7] ident[7,20] colon[20,21] whitespace[21,22] ident[22,23] number[23,28]integer comma[28,29] whitespace[29,30] ident[30,31] dimension[31,36|31,34|34,36]integer comma[36,37] whitespace[37,38] ident[38,39] number[39,44]integer comma[44,45] whitespace[45,46] ident[46,47] number[47,52]integer comma[52,53] whitespace[53,54] ident[54,55] delim[55,56] ident[56,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] whitespace[63,64] at-keyword[64,66|65,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,71] ident[71,72] colon[72,73] whitespace[73,74] function[74,76|74,75] right-parenthesis[76,77] semicolon[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: AtRule[0,63] name="x" name[1,2] block[3,63]
    prelude: Whitespace[2,3] value=" "
    declarations: Declaration[7,60] name="unicode-range" name[7,20] value[22,60]
      value[0]: Ident[22,23] value="U"
      value[1]: Number[23,28] value=2074 integer value[23,28]
      value[2]: Comma[28,29] value=","
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,31] value="U"
      value[5]: Dimension[31,36] name="AC" value=20 integer name[34,36] value[31,34]
      value[6]: Comma[36,37] value=","
      value[7]: Whitespace[37,38] value=" "
      value[8]: Ident[38,39] value="U"
      value[9]: Number[39,44] value=2212 integer value[39,44]
      value[10]: Comma[44,45] value=","
      value[11]: Whitespace[45,46] value=" "
      value[12]: Ident[46,47] value="U"
      value[13]: Number[47,52] value=2215 integer value[47,52]
      value[14]: Comma[52,53] value=","
      value[15]: Whitespace[53,54] value=" "
      value[16]: Ident[54,55] value="U"
      value[17]: Delim[55,56] value="+"
      value[18]: Ident[56,60] value="E0FF"
  rules[1]: AtRule[64,80] name="x" name[65,66] block[67,80]
    prelude: Whitespace[66,67] value=" "
    declarations: Declaration[71,77] name="a" name[71,72] value[74,77]
      value: Function[74,77] name="a" name[74,75]
```

## prints {"mode":"beautify"}: code

```
@x {
  unicode-range: U+2074, U+20AC, U+2212, U+2215, U+E0FF;
}
@x {
  a: a();
}

```

## prints {"mode":"minify"}: code

```
@x{unicode-range:U+2074,U+20AC,U+2212,U+2215,U+E0FF}@x{a:a()}
```

## prints {"mode":"copy"}: code

```
@x {
  unicode-range: U+2074, U+20AC, U+2212, U+2215, U+E0FF;
}
@x {
  a: a();
}
```
