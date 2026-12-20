## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,15] colon[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] dimension[21,26|21,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] at-keyword[29,36|30,36] whitespace[36,37] url[37,47|41,46] semicolon[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,29] block[3,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,26] name="transition" name[5,15] value[17,26]
      value[0]: Ident[17,20] value="all"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,26] name="ms" value=500 integer name[24,26] value[21,24]
  rules[1]: AtRule[29,47] name="import" name[30,36]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Url[37,47] value="x.css" value[41,46]
```

## prints {"mode":"beautify"}: code

```
.a {
  transition: all 500ms;
}
@import url(x.css);

```

## prints {"mode":"minify"}: code

```
.a{transition:.5s}@import url(x.css);
```

## prints {"mode":"copy"}: code

```
.a {
transition: all 500ms;
}@import url(x.css);
```
