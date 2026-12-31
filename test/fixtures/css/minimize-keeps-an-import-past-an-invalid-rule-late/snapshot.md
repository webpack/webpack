## tokenizes: tokens

```
dimension[0,3|0,1|1,3]integer whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] right-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] at-keyword[23,30|24,30] whitespace[30,31] url[31,41|35,40] semicolon[41,42] whitespace[42,43] delim[43,44] ident[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,51] colon[51,52] whitespace[52,53] number[53,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: QualifiedRule[0,15] block[4,15]
    prelude[0]: Dimension[0,3] name="px" value=5 integer name[1,3] value[0,1]
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,12] name="top" name[6,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
  rules[1]: QualifiedRule[16,22] block[19,22]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,18] value="a"
    prelude[2]: Whitespace[18,19] value=" "
  rules[2]: AtRule[23,41] name="import" name[24,30]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: Url[31,41] value="x.css" value[35,40]
  rules[3]: QualifiedRule[43,57] block[46,57]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="b"
    prelude[2]: Whitespace[45,46] value=" "
    declarations: Declaration[48,54] name="top" name[48,51] value[53,54]
      value: Number[53,54] value=0 integer value[53,54]
```

## prints {"mode":"beautify"}: code

```
5px {
  top: 0;
}
.a {
}
@import url(x.css);
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
5px{top:0}.a{}@import url(x.css);.b{top:0}
```

## prints {"mode":"copy"}: code

```
5px { top: 0; } .a { } @import url(x.css); .b { top: 0; }

```
