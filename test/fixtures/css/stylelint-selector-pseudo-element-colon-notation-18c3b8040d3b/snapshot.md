## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] comma[9,10] whitespace[10,11] ident[11,12] left-square-bracket[12,13] ident[13,24] delim[24,25] string[25,33|26,32] right-square-bracket[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[35,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Comma[9,10] value=","
    prelude[5]: Whitespace[10,11] value=" "
    prelude[6]: Ident[11,12] value="a"
    prelude[7]: SimpleBlock[12,34] value="["
      value[0]: Ident[13,24] value="data-before"
      value[1]: Delim[24,25] value="="
      value[2]: String[25,33] value="before" value[26,32]
    prelude[8]: Whitespace[34,35] value=" "
    declarations: Declaration[37,48] name="color" name[37,42] value[44,48]
      value: Ident[44,48] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::before,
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
a::before, a[data-before='before'] { color: pink; }
```
