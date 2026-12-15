## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,21]number right-parenthesis[21,22] semicolon[22,23] ident[23,26] colon[26,27] number[27,28]integer semicolon[28,29] ident[29,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,43] colon[43,44] number[44,45]integer semicolon[45,46] ident[46,50] colon[50,51] number[51,52]integer right-curly-bracket[52,53] at-keyword[53,59|54,59] whitespace[59,60] left-parenthesis[60,61] ident[61,70] colon[70,71] dimension[71,76|71,74|74,76]integer right-parenthesis[76,77] left-curly-bracket[77,78] ident[78,79] left-curly-bracket[79,80] ident[80,81] colon[81,82] ident[82,83] right-curly-bracket[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Function[8,22] name="rgba" name[8,12]
        value[0]: Number[13,14] value=0 integer value[13,14]
        value[1]: Comma[14,15] value=","
        value[2]: Number[15,16] value=0 integer value[15,16]
        value[3]: Comma[16,17] value=","
        value[4]: Number[17,18] value=0 integer value[17,18]
        value[5]: Comma[18,19] value=","
        value[6]: Number[19,21] value=0.5 value[19,21]
    declarations[1]: Declaration[23,28] name="top" name[23,26] value[27,28]
      value: Number[27,28] value=0 integer value[27,28]
    declarations[2]: Declaration[29,36] name="right" name[29,34] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
    declarations[3]: Declaration[37,45] name="bottom" name[37,43] value[44,45]
      value: Number[44,45] value=0 integer value[44,45]
    declarations[4]: Declaration[46,52] name="left" name[46,50] value[51,52]
      value: Number[51,52] value=0 integer value[51,52]
  rules[1]: AtRule[53,85] name="media" name[54,59] block[77,85]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: SimpleBlock[60,77] value="("
      value[0]: Ident[61,70] value="min-width"
      value[1]: Colon[70,71] value=":"
      value[2]: Dimension[71,76] name="px" value=100 integer name[74,76] value[71,74]
    rules: QualifiedRule[78,84] block[79,84]
      prelude: Ident[78,79] value="b"
      declarations: Declaration[80,83] name="c" name[80,81] value[82,83]
        value: Ident[82,83] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 0.5);
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
@media (min-width: 100px) {
  b {
    c: d;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080;inset:0}@media (width>=100px){b{c:d}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","op_mini all"]}}: code

```
a{color:rgba(0,0,0,.5);top:0;right:0;bottom:0;left:0}@media (min-width:100px){b{c:d}}
```

## prints {"mode":"minify","environment":{"browsers":["kaios 2.5"]}}: code

```
a{color:rgba(0,0,0,.5);top:0;right:0;bottom:0;left:0}@media (min-width:100px){b{c:d}}
```

## prints {"mode":"minify","environment":{"browsers":["op_mini all"]}}: code

```
a{color:rgba(0,0,0,.5);top:0;right:0;bottom:0;left:0}@media (min-width:100px){b{c:d}}
```

## prints {"mode":"copy"}: code

```
a{color:rgba(0,0,0,.5);top:0;right:0;bottom:0;left:0}@media (min-width:100px){b{c:d}}
```
