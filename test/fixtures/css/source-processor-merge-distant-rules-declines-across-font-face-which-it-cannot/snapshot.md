## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,23|14,23] left-curly-bracket[23,24] ident[24,35] colon[35,36] ident[36,37] semicolon[37,38] ident[38,41] colon[41,42] url[42,54|46,53] right-curly-bracket[54,55] delim[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,55] name="font-face" name[14,23] block[23,55]
    declarations[0]: Declaration[24,37] name="font-family" name[24,35] value[36,37]
      value: Ident[36,37] value="x"
    declarations[1]: Declaration[38,54] name="src" name[38,41] value[42,54]
      value: Url[42,54] value="a.woff2" value[46,53]
  rules[2]: QualifiedRule[55,68] block[57,68]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,57] value="c"
    declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
      value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@font-face {
  font-family: x;
  src: url(a.woff2);
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```
