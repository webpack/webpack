## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] delim[41,42] colon[42,43] colon[43,44] ident[44,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,58] colon[58,59] whitespace[59,60] ident[60,65] semicolon[65,66] whitespace[66,67] ident[67,72] colon[72,73] whitespace[73,74] ident[74,79] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] right-curly-bracket[83,84] whitespace[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[2,86]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    rules: AtRule[17,84] name="media" name[18,23] block[24,84]
      prelude: Whitespace[23,24] value=" "
      declarations: Declaration[26,39] name="color" name[26,31] value[33,39]
        value: Ident[33,39] value="orange"
      rules: QualifiedRule[41,82] block[51,82]
        prelude[0]: Delim[41,42] value="&"
        prelude[1]: Colon[42,43] value=":"
        prelude[2]: Colon[43,44] value=":"
        prelude[3]: Ident[44,50] value="before"
        prelude[4]: Whitespace[50,51] value=" "
        declarations[0]: Declaration[53,65] name="color" name[53,58] value[60,65]
          value: Ident[60,65] value="black"
        declarations[1]: Declaration[67,79] name="color" name[67,72] value[74,79]
          value: Ident[74,79] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  @media {
    color: orange;
    &::before {
      color: black;
      color: white;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;@media{color:orange;&:before{color:#fff}}}
```

## prints {"mode":"copy"}: code

```
a { color: pink; @media { color: orange; &::before { color: black; color: white; } } }
```
