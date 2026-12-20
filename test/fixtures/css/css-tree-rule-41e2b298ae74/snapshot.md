## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,19] at-keyword[19,25|20,25] whitespace[25,26] left-parenthesis[26,27] ident[27,38] colon[38,39] whitespace[39,40] ident[40,49] right-parenthesis[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,58] colon[58,59] whitespace[59,60] ident[60,63] semicolon[63,64] whitespace[64,65] at-keyword[65,71|66,71] whitespace[71,72] left-parenthesis[72,73] ident[73,82] colon[82,83] whitespace[83,84] dimension[84,90|84,88|88,90]integer right-parenthesis[90,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,106] semicolon[106,107] whitespace[107,108] right-curly-bracket[108,109] whitespace[109,110] right-curly-bracket[110,111] whitespace[111,112] right-curly-bracket[112,113] end=113
```

## parses: tree

```
Stylesheet[0,113]
  rules: QualifiedRule[0,113] block[4,113]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    declarations: Declaration[6,17] name="color" name[6,11] value[13,17]
      value: Ident[13,17] value="blue"
    rules: AtRule[19,111] name="media" name[20,25] block[51,111]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: SimpleBlock[26,50] value="("
        value[0]: Ident[27,38] value="orientation"
        value[1]: Colon[38,39] value=":"
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,49] value="landscape"
      prelude[2]: Whitespace[50,51] value=" "
      declarations: Declaration[53,63] name="color" name[53,58] value[60,63]
        value: Ident[60,63] value="red"
      rules: AtRule[65,109] name="media" name[66,71] block[92,109]
        prelude[0]: Whitespace[71,72] value=" "
        prelude[1]: SimpleBlock[72,91] value="("
          value[0]: Ident[73,82] value="min-width"
          value[1]: Colon[82,83] value=":"
          value[2]: Whitespace[83,84] value=" "
          value[3]: Dimension[84,90] name="px" value=1024 integer name[88,90] value[84,88]
        prelude[2]: Whitespace[91,92] value=" "
        declarations: Declaration[94,106] name="color" name[94,99] value[101,106]
          value: Ident[101,106] value="green"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: blue;
  @media (orientation: landscape) {
    color: red;
    @media (min-width: 1024px) {
      color: green;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{color:blue;@media (orientation:landscape){color:red;@media (width>=1024px){color:green}}}
```

## prints {"mode":"copy"}: code

```
.foo{ color: blue; @media (orientation: landscape) { color: red; @media (min-width: 1024px) { color: green; } } }
```
