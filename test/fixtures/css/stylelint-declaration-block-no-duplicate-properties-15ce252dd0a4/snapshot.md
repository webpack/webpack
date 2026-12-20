## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    rules: AtRule[17,56] name="media" name[18,23] block[24,56]
      prelude: Whitespace[23,24] value=" "
      declarations[0]: Declaration[26,39] name="color" name[26,31] value[33,39]
        value: Ident[33,39] value="orange"
      declarations[1]: Declaration[41,53] name="color" name[41,46] value[48,53]
        value: Ident[48,53] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  @media {
    color: orange;
    color: black;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;@media{color:#000}}
```

## prints {"mode":"copy"}: code

```
a { color: pink; @media { color: orange; color: black; } }
```
