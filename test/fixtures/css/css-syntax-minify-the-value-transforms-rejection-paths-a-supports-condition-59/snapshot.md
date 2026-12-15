## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,26] ident[26,29] whitespace[29,31] left-parenthesis[31,32] ident[32,35] colon[35,36] dimension[36,39|36,37|37,39]integer right-parenthesis[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="supports" name[1,9] block[40,54]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Whitespace[24,26] value="  "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,31] value="  "
    prelude[5]: SimpleBlock[31,40] value="("
      value[0]: Ident[32,35] value="gap"
      value[1]: Colon[35,36] value=":"
      value[2]: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
    rules: QualifiedRule[41,53] block[42,53]
      prelude: Ident[41,42] value="a"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) and (gap: 1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid) and (gap:1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid)  and  (gap:1px){a{color:red}}
```
