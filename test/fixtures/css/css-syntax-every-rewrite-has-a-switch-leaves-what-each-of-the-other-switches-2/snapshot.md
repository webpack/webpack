## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,25] colon[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] at-keyword[46,55|47,55] whitespace[55,56] left-parenthesis[56,57] ident[57,58] colon[58,59] ident[59,60] right-parenthesis[60,61] whitespace[61,62] ident[62,65] whitespace[65,66] left-parenthesis[66,67] ident[67,68] colon[68,69] ident[69,70] right-parenthesis[70,71] left-curly-bracket[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] ident[80,83] right-curly-bracket[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: AtRule[0,46] name="media" name[1,6] block[32,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,14] value="and"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: SimpleBlock[15,32] value="("
      value[0]: Ident[16,25] value="min-width"
      value[1]: Colon[25,26] value=":"
      value[2]: Dimension[26,31] name="px" value=100 integer name[29,31] value[26,29]
    rules: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
  rules[1]: AtRule[46,85] name="supports" name[47,55] block[71,85]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,61] value="("
      value[0]: Ident[57,58] value="a"
      value[1]: Colon[58,59] value=":"
      value[2]: Ident[59,60] value="b"
    prelude[2]: Whitespace[61,62] value=" "
    prelude[3]: Ident[62,65] value="and"
    prelude[4]: Whitespace[65,66] value=" "
    prelude[5]: SimpleBlock[66,71] value="("
      value[0]: Ident[67,68] value="a"
      value[1]: Colon[68,69] value=":"
      value[2]: Ident[69,70] value="b"
    rules: QualifiedRule[72,84] block[73,84]
      prelude: Ident[72,73] value="c"
      declarations: Declaration[74,83] name="color" name[74,79] value[80,83]
        value: Ident[80,83] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all and (min-width: 100px) {
  a {
    color: red;
  }
}
@supports (a: b) and (a: b) {
  c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=100px){a{color:red}}@supports(a:b){c{color:red}}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
@media all and (min-width:100px){a{color:red}}@supports(a:b) and (a:b){c{color:red}}
```

## prints {"mode":"minify","transforms":{}}: code

```
@media (width>=100px){a{color:red}}@supports(a:b){c{color:red}}
```

## prints {"mode":"copy"}: code

```
@media all and (min-width:100px){a{color:red}}@supports (a:b) and (a:b){c{color:red}}
```
