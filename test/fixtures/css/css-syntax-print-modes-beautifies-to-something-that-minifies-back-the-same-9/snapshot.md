## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] ident[14,17] whitespace[17,18] dimension[18,23|18,21|21,23]integer right-curly-bracket[23,24] at-keyword[24,31|25,31] whitespace[31,32] url[32,42|36,41] semicolon[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,23] name="transition" name[3,13] value[14,23]
      value[0]: Ident[14,17] value="all"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,23] name="ms" value=500 integer name[21,23] value[18,21]
  rules[1]: AtRule[24,42] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Url[32,42] value="x.css" value[36,41]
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
.a{transition:all 500ms}@import url(x.css);
```
