## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] at-keyword[26,35|27,35] whitespace[35,36] left-parenthesis[36,37] ident[37,42] colon[42,43] ident[43,46] right-parenthesis[46,47] left-curly-bracket[47,48] ident[48,67] colon[67,68] dimension[68,71|68,69|69,71]integer right-curly-bracket[71,72] ident[72,89] colon[89,90] dimension[90,93|90,91|91,93]integer right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[1,94]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="margin-inline-start" name[2,21] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[1]: Declaration[72,93] name="margin-inline-end" name[72,89] value[90,93]
      value: Dimension[90,93] name="px" value=2 integer name[91,93] value[90,91]
    rules: AtRule[26,72] name="supports" name[27,35] block[47,72]
      prelude[0]: Whitespace[35,36] value=" "
      prelude[1]: SimpleBlock[36,47] value="("
        value[0]: Ident[37,42] value="color"
        value[1]: Colon[42,43] value=":"
        value[2]: Ident[43,46] value="red"
      declarations: Declaration[48,71] name="margin-inline-start" name[48,67] value[68,71]
        value: Dimension[68,71] name="px" value=9 integer name[69,71] value[68,69]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline-start: 1px;
  @supports (color: red) {
    margin-inline-start: 9px;
  }
  margin-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline-start:1px;@supports(color:red){margin-inline-start:9px}margin-inline-end:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-inline-start:1px;@supports (color:red){margin-inline-start:9px}margin-inline-end:2px}
```
