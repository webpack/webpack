## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] function[15,26|15,25] right-parenthesis[26,27] left-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,44] colon[44,45] dimension[45,48|45,46|46,48]integer right-curly-bracket[48,49] at-keyword[49,63|50,63] whitespace[63,64] function[64,75|64,74] right-parenthesis[75,76] left-curly-bracket[76,77] delim[77,78] ident[78,79] left-curly-bracket[79,80] ident[80,83] colon[83,84] number[84,85]integer right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: AtRule[0,38] name="-moz-document" name[1,14] block[27,38]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Function[15,27] name="url-prefix" name[15,25]
    rules: QualifiedRule[28,37] block[30,37]
      prelude[0]: Delim[28,29] value="."
      prelude[1]: Ident[29,30] value="a"
      declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
  rules[1]: QualifiedRule[38,49] block[40,49]
    prelude[0]: Delim[38,39] value="."
    prelude[1]: Ident[39,40] value="b"
    declarations: Declaration[41,48] name="top" name[41,44] value[45,48]
      value: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
  rules[2]: AtRule[49,87] name="-moz-document" name[50,63] block[76,87]
    prelude[0]: Whitespace[63,64] value=" "
    prelude[1]: Function[64,76] name="url-prefix" name[64,74]
    rules: QualifiedRule[77,86] block[79,86]
      prelude[0]: Delim[77,78] value="."
      prelude[1]: Ident[78,79] value="a"
      declarations: Declaration[80,85] name="top" name[80,83] value[84,85]
        value: Number[84,85] value=0 integer value[84,85]
```

## prints {"mode":"beautify"}: code

```
@-moz-document url-prefix() {
  .a {
    top: 0;
  }
}
.b {
  top: 1px;
}
@-moz-document url-prefix() {
  .a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.b{top:1px}@-moz-document url-prefix(){.a{top:0}}
```

## prints {"mode":"copy"}: code

```
@-moz-document url-prefix(){.a{top:0}}.b{top:1px}@-moz-document url-prefix(){.a{top:0}}
```
