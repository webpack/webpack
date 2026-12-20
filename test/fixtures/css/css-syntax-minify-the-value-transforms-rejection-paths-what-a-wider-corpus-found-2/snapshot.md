## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer right-curly-bracket[10,11] at-keyword[11,25|12,25] whitespace[25,26] function[26,37|26,36] right-parenthesis[37,38] left-curly-bracket[38,39] delim[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,10] name="top" name[3,6] value[7,10]
      value: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
  rules[1]: AtRule[11,49] name="-moz-document" name[12,25] block[38,49]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Function[26,38] name="url-prefix" name[26,36]
    rules: QualifiedRule[39,48] block[41,48]
      prelude[0]: Delim[39,40] value="."
      prelude[1]: Ident[40,41] value="a"
      declarations: Declaration[42,47] name="top" name[42,45] value[46,47]
        value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
.b {
  top: 1px;
}
@-moz-document url-prefix() {
  .a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.b{top:1px}@-moz-document url-prefix(){.a{top:0}}
```

## prints {"mode":"copy"}: code

```
.b{top:1px}@-moz-document url-prefix(){.a{top:0}}
```
