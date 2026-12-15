## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] comma[8,9] whitespace[9,10] ident[10,11] colon[11,12] ident[12,17] comma[17,18] whitespace[18,19] ident[19,20] colon[20,21] ident[21,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[34,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Comma[8,9] value=","
    prelude[4]: Whitespace[9,10] value=" "
    prelude[5]: Ident[10,11] value="a"
    prelude[6]: Colon[11,12] value=":"
    prelude[7]: Ident[12,17] value="after"
    prelude[8]: Comma[17,18] value=","
    prelude[9]: Whitespace[18,19] value=" "
    prelude[10]: Ident[19,20] value="a"
    prelude[11]: Colon[20,21] value=":"
    prelude[12]: Ident[21,33] value="first-letter"
    prelude[13]: Whitespace[33,34] value=" "
    declarations: Declaration[36,47] name="color" name[36,41] value[43,47]
      value: Ident[43,47] value="pink"
```

## prints {"mode":"beautify"}: code

```
a:before,
a:after,
a:first-letter {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:after,a:before,a:first-letter{color:pink}
```

## prints {"mode":"copy"}: code

```
a:before, a:after, a:first-letter { color: pink; }
```
