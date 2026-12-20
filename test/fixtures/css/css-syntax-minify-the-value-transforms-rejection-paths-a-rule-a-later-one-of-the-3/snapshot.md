## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,23] colon[23,24] ident[24,27] whitespace[27,28] dimension[28,31|28,30|30,31]number right-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,50] colon[50,51] ident[51,54] whitespace[54,55] dimension[55,58|55,57|57,58]number comma[58,59] ident[59,70] whitespace[70,71] dimension[71,74|71,73|73,74]number right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="media" name[1,6] block[10,76]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,32] block[12,32]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,31] name="transition" name[13,23] value[24,31]
        value[0]: Ident[24,27] value="top"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Dimension[28,31] name="s" value=0.2 name[30,31] value[28,30]
    rules[1]: QualifiedRule[32,38] block[33,38]
      prelude: Ident[32,33] value="b"
      declarations: Declaration[34,37] name="x" name[34,35] value[36,37]
        value: Number[36,37] value=1 integer value[36,37]
    rules[2]: QualifiedRule[38,75] block[39,75]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,74] name="transition" name[40,50] value[51,74]
        value[0]: Ident[51,54] value="top"
        value[1]: Whitespace[54,55] value=" "
        value[2]: Dimension[55,58] name="s" value=0.2 name[57,58] value[55,57]
        value[3]: Comma[58,59] value=","
        value[4]: Ident[59,70] value="-webkit-top"
        value[5]: Whitespace[70,71] value=" "
        value[6]: Dimension[71,74] name="s" value=0.2 name[73,74] value[71,73]
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    transition: top 0.2s;
  }
  b {
    x: 1;
  }
  a {
    transition:
      top 0.2s,
      -webkit-top 0.2s;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{b{x:1}a{transition:top.2s,-webkit-top.2s}}
```

## prints {"mode":"copy"}: code

```
@media all{a{transition:top .2s}b{x:1}a{transition:top .2s,-webkit-top .2s}}
```
