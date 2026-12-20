## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] comma[8,9] whitespace[9,10] ident[10,11] left-square-bracket[11,12] ident[12,23] delim[23,24] string[24,32|25,31] right-square-bracket[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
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
    prelude[6]: SimpleBlock[11,33] value="["
      value[0]: Ident[12,23] value="data-before"
      value[1]: Delim[23,24] value="="
      value[2]: String[24,32] value="before" value[25,31]
    prelude[7]: Whitespace[33,34] value=" "
    declarations: Declaration[36,47] name="color" name[36,41] value[43,47]
      value: Ident[43,47] value="pink"
```

## prints {"mode":"beautify"}: code

```
a:before,
a[data-before="before"] {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:before,a[data-before=before]{color:pink}
```

## prints {"mode":"copy"}: code

```
a:before, a[data-before='before'] { color: pink; }
```
