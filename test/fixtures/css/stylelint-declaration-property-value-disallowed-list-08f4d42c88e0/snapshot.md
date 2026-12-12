## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,30|23,29] number[30,33]number comma[33,34] whitespace[34,35] number[35,38]number comma[38,39] whitespace[39,40] number[40,43]number comma[43,44] whitespace[44,45] number[45,48]number comma[48,49] whitespace[49,50] number[50,53]number comma[53,54] whitespace[54,55] number[55,58]number right-parenthesis[58,59] whitespace[59,60] function[60,70|60,69] dimension[70,74|70,72|72,74]integer comma[74,75] whitespace[75,76] percentage[76,79|76,78]integer right-parenthesis[79,80] semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,80] name="-webkit-transform" name[4,21] value[23,80]
      value[0]: Function[23,59] name="matrix" name[23,29]
        value[0]: Number[30,33] value=1 value[30,33]
        value[1]: Comma[33,34] value=","
        value[2]: Whitespace[34,35] value=" "
        value[3]: Number[35,38] value=2 value[35,38]
        value[4]: Comma[38,39] value=","
        value[5]: Whitespace[39,40] value=" "
        value[6]: Number[40,43] value=3 value[40,43]
        value[7]: Comma[43,44] value=","
        value[8]: Whitespace[44,45] value=" "
        value[9]: Number[45,48] value=4 value[45,48]
        value[10]: Comma[48,49] value=","
        value[11]: Whitespace[49,50] value=" "
        value[12]: Number[50,53] value=5 value[50,53]
        value[13]: Comma[53,54] value=","
        value[14]: Whitespace[54,55] value=" "
        value[15]: Number[55,58] value=6 value[55,58]
      value[1]: Whitespace[59,60] value=" "
      value[2]: Function[60,80] name="translate" name[60,69]
        value[0]: Dimension[70,74] name="px" value=12 integer name[72,74] value[70,72]
        value[1]: Comma[74,75] value=","
        value[2]: Whitespace[75,76] value=" "
        value[3]: Percentage[76,79] value=50 integer value[76,78]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: matrix(1.0, 2.0, 3.0, 4.0, 5.0, 6.0) translate(12px, 50%);
}
```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:matrix(1,2,3,4,5,6)translate(12px,50%)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: matrix(1.0, 2.0, 3.0, 4.0, 5.0, 6.0) translate(12px, 50%); }
```
