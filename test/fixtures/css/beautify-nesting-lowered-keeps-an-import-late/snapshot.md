## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] delim[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,12] colon[12,13] whitespace[13,14] number[14,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] at-keyword[21,28|22,28] whitespace[28,29] url[29,35|33,34] semicolon[35,36] whitespace[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: QualifiedRule[5,18] block[7,18]
      prelude[0]: Delim[5,6] value="."
      prelude[1]: Whitespace[6,7] value=" "
      declarations: Declaration[9,15] name="top" name[9,12] value[14,15]
        value: Number[14,15] value=0 integer value[14,15]
  rules[1]: AtRule[21,35] name="import" name[22,28]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Url[29,35] value="x" value[33,34]
```

## prints {"mode":"beautify"}: code

```
.a {
  . {
    top: 0;
  }
}
@import url(x);

```

## prints {"mode":"minify"}: code

```
.a{.{top:0}}@import url(x);
```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100"]}}: code

```
.a {
}
@import url(x);

```

## prints {"mode":"copy"}: code

```
.a { . { top: 0; } } @import url(x);

```
