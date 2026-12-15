## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] comma[9,10] whitespace[10,11] ident[11,12] colon[12,13] colon[13,14] ident[14,19] comma[19,20] whitespace[20,21] ident[21,22] colon[22,23] colon[23,24] ident[24,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,44] colon[44,45] whitespace[45,46] ident[46,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[37,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Comma[9,10] value=","
    prelude[5]: Whitespace[10,11] value=" "
    prelude[6]: Ident[11,12] value="a"
    prelude[7]: Colon[12,13] value=":"
    prelude[8]: Colon[13,14] value=":"
    prelude[9]: Ident[14,19] value="after"
    prelude[10]: Comma[19,20] value=","
    prelude[11]: Whitespace[20,21] value=" "
    prelude[12]: Ident[21,22] value="a"
    prelude[13]: Colon[22,23] value=":"
    prelude[14]: Colon[23,24] value=":"
    prelude[15]: Ident[24,36] value="first-letter"
    prelude[16]: Whitespace[36,37] value=" "
    declarations: Declaration[39,50] name="color" name[39,44] value[46,50]
      value: Ident[46,50] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::before,
a::after,
a::first-letter {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:after,a:before,a:first-letter{color:pink}
```

## prints {"mode":"copy"}: code

```
a::before, a::after, a::first-letter { color: pink; }
```
