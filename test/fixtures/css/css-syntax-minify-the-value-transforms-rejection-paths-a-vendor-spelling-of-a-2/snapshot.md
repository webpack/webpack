## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] number[21,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] number[31,32]integer whitespace[32,33] function[33,38|33,37] number[38,39]integer comma[39,40] number[40,41]integer comma[41,42] number[42,43]integer comma[43,44] number[44,47]number right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="-webkit-box-shadow" name[2,20] value[21,48]
      value[0]: Number[21,22] value=0 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
      value[5]: Whitespace[30,31] value=" "
      value[6]: Number[31,32] value=0 integer value[31,32]
      value[7]: Whitespace[32,33] value=" "
      value[8]: Function[33,48] name="rgba" name[33,37]
        value[0]: Number[38,39] value=0 integer value[38,39]
        value[1]: Comma[39,40] value=","
        value[2]: Number[40,41] value=0 integer value[40,41]
        value[3]: Comma[41,42] value=","
        value[4]: Number[42,43] value=0 integer value[42,43]
        value[5]: Comma[43,44] value=","
        value[6]: Number[44,47] value=0.2 value[44,47]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-box-shadow: 0 1px 5px 0 rgba(0, 0, 0, 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-box-shadow:0 1px 5px#0003}
```

## prints {"mode":"copy"}: code

```
a{-webkit-box-shadow:0 1px 5px 0 rgba(0,0,0,0.2)}
```
