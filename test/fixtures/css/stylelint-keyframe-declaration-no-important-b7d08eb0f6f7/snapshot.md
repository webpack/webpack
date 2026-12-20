## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,36] colon[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] delim[42,43] whitespace[43,44] ident[44,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="keyframes" name[1,10] block[21,58]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,20] value="important"
    prelude[2]: Whitespace[20,21] value=" "
    rules: QualifiedRule[23,56] block[28,56]
      prelude[0]: Ident[23,27] value="from"
      prelude[1]: Whitespace[27,28] value=" "
      declarations: Declaration[30,53] name="margin" important name[30,36] value[38,41]
        value: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
@keyframes important {
  from {
    margin: 1px !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes important{0%{margin:1px!important}}
```

## prints {"mode":"copy"}: code

```
@keyframes important { from { margin: 1px ! important; } }
```
