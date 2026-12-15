## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,8] colon[8,9] whitespace[9,10] ident[10,14] semicolon[14,15] whitespace[15,16] delim[16,17] colon[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] at-keyword[42,47|43,47] whitespace[47,48] colon[48,49] function[49,53|49,52] delim[53,54] right-parenthesis[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,63] colon[63,64] whitespace[64,65] ident[65,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[1,73]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,14] name="color" name[3,8] value[10,14]
      value: Ident[10,14] value="blue"
    rules[0]: QualifiedRule[16,41] block[24,41]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Colon[17,18] value=":"
      prelude[2]: Ident[18,23] value="hover"
      prelude[3]: Whitespace[23,24] value=" "
      declarations: Declaration[26,38] name="color" name[26,31] value[33,38]
        value: Ident[33,38] value="green"
    rules[1]: AtRule[42,71] name="nest" name[43,47] block[56,71]
      prelude[0]: Whitespace[47,48] value=" "
      prelude[1]: Colon[48,49] value=":"
      prelude[2]: Function[49,55] name="not" name[49,52]
        value: Delim[53,54] value="&"
      prelude[3]: Whitespace[55,56] value=" "
      declarations: Declaration[58,68] name="color" name[58,63] value[65,68]
        value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: blue;
  &:hover {
    color: green;
  }
  @nest :not(&) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;&:hover{color:green}@nest :not(&){color:red}}
```

## prints {"mode":"copy"}: code

```
a{ color: blue; &:hover { color: green; } @nest :not(&) { color: red; } }
```
