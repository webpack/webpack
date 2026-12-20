## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] at-keyword[27,37|28,37] left-curly-bracket[37,38] ident[38,49] colon[49,50] ident[50,51] semicolon[51,52] ident[52,55] colon[55,56] url[56,68|60,67] right-curly-bracket[68,69] delim[69,70] ident[70,71] left-curly-bracket[71,72] ident[72,77] colon[77,78] ident[78,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,27] block[15,27]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Ident[22,26] value="blue"
  rules[2]: AtRule[27,69] name="font-face" name[28,37] block[37,69]
    declarations[0]: Declaration[38,51] name="font-family" name[38,49] value[50,51]
      value: Ident[50,51] value="x"
    declarations[1]: Declaration[52,68] name="src" name[52,55] value[56,68]
      value: Url[56,68] value="a.woff2" value[60,67]
  rules[3]: QualifiedRule[69,82] block[71,82]
    prelude[0]: Delim[69,70] value="."
    prelude[1]: Ident[70,71] value="c"
    declarations: Declaration[72,81] name="color" name[72,77] value[78,81]
      value: Ident[78,81] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  color: blue;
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
.a{color:red}.b{color:blue}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}.b{color:blue}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{color:blue}@font-face{font-family:x;src:url(a.woff2)}.c{color:red}
```
