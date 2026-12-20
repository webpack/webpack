## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] ident[24,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,47] whitespace[47,48] delim[48,49] ident[49,58] semicolon[58,59] whitespace[59,60] ident[60,65] colon[65,66] whitespace[66,67] dimension[67,70|67,68|68,70]integer whitespace[70,71] right-curly-bracket[71,72] whitespace[72,73] ident[73,74] whitespace[74,75] left-curly-bracket[75,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] ident[80,81] whitespace[81,82] left-curly-bracket[82,83] whitespace[83,84] ident[84,85] colon[85,86] whitespace[86,87] function[87,89|87,88] number[89,90]integer right-parenthesis[90,91] whitespace[91,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules[0]: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
  rules[1]: AtRule[17,79] name="media" name[18,23] block[31,79]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Ident[24,30] value="screen"
    prelude[2]: Whitespace[30,31] value=" "
    rules[0]: QualifiedRule[33,72] block[35,72]
      prelude[0]: Ident[33,34] value="a"
      prelude[1]: Whitespace[34,35] value=" "
      declarations[0]: Declaration[37,58] name="color" important name[37,42] value[44,47]
        value: Ident[44,47] value="red"
      declarations[1]: Declaration[60,71] name="width" name[60,65] value[67,70]
        value: Dimension[67,70] name="px" value=1 integer name[68,70] value[67,68]
    rules[1]: QualifiedRule[73,77] block[75,77]
      prelude[0]: Ident[73,74] value="b"
      prelude[1]: Whitespace[74,75] value=" "
  rules[2]: QualifiedRule[80,93] block[82,93]
    prelude[0]: Ident[80,81] value="c"
    prelude[1]: Whitespace[81,82] value=" "
    declarations: Declaration[84,92] name="d" name[84,85] value[87,91]
      value: Function[87,91] name="f" name[87,88]
        value: Number[89,90] value=1 integer value[89,90]
```

## prints {"mode":"beautify"}: code

```
@import "a.css";
@media screen {
  a {
    color: red !important;
    width: 1px;
  }
  b {
  }
}
c {
  d: f(1);
}

```

## prints {"mode":"minify"}: code

```
@import "a.css";@media screen{a{color:red!important;width:1px}}c{d:f(1)}
```

## prints {"mode":"copy"}: code

```
@import "a.css"; @media screen { a { color: red !important; width: 1px } b {} } c { d: f(1) }
```
