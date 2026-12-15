## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] at-keyword[19,25|20,25] whitespace[25,26] left-parenthesis[26,27] ident[27,36] colon[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] delim[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,56] colon[56,57] whitespace[57,58] number[58,59]integer whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,18] block[3,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
  rules[1]: AtRule[19,63] name="media" name[20,25] block[43,63]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: SimpleBlock[26,42] value="("
      value[0]: Ident[27,36] value="min-width"
      value[1]: Colon[36,37] value=":"
      value[2]: Whitespace[37,38] value=" "
      value[3]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
    prelude[2]: Whitespace[42,43] value=" "
    rules: QualifiedRule[45,61] block[48,61]
      prelude[0]: Delim[45,46] value="."
      prelude[1]: Ident[46,47] value="b"
      prelude[2]: Whitespace[47,48] value=" "
      declarations: Declaration[50,60] name="margin" name[50,56] value[58,59]
        value: Number[58,59] value=0 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@media (min-width: 1px) {
  .b {
    margin: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@media (width>=1px){.b{margin:0}}
```

## prints {"mode":"copy"}: code

```
.a { color: red; } @media (min-width: 1px) { .b { margin: 0 } }
```
