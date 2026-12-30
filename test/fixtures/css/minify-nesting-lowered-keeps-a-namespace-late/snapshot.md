## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] delim[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,12] colon[12,13] whitespace[13,14] number[14,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] at-keyword[21,31|22,31] whitespace[31,32] ident[32,33] whitespace[33,34] url[34,40|38,39] semicolon[40,41] whitespace[41,42] ident[42,43] delim[43,44] ident[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,52] colon[52,53] whitespace[53,54] number[54,55]integer semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: QualifiedRule[5,18] block[7,18]
      prelude[0]: Delim[5,6] value="."
      prelude[1]: Whitespace[6,7] value=" "
      declarations: Declaration[9,15] name="top" name[9,12] value[14,15]
        value: Number[14,15] value=0 integer value[14,15]
  rules[1]: AtRule[21,40] name="namespace" name[22,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Ident[32,33] value="s"
    prelude[2]: Whitespace[33,34] value=" "
    prelude[3]: Url[34,40] value="x" value[38,39]
  rules[2]: QualifiedRule[42,58] block[46,58]
    prelude[0]: Ident[42,43] value="s"
    prelude[1]: Delim[43,44] value="|"
    prelude[2]: Ident[44,45] value="b"
    prelude[3]: Whitespace[45,46] value=" "
    declarations: Declaration[48,55] name="left" name[48,52] value[54,55]
      value: Number[54,55] value=0 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
.a {
  . {
    top: 0;
  }
}
@namespace s url(x);
s|b {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{.{top:0}}@namespace s url(x);s|b{left:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
.a{}@namespace s url(x);s|b{left:0}
```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
.a {
}
@namespace s url(x);
s|b {
  left: 0;
}

```

## prints {"mode":"copy"}: code

```
.a { . { top: 0; } } @namespace s url(x); s|b { left: 0; }

```
