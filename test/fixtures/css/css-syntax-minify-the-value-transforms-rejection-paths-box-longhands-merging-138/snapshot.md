## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,11|3,11] whitespace[11,12] left-parenthesis[12,13] ident[13,18] colon[18,19] ident[19,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] ident[34,53] colon[53,54] dimension[54,57|54,55|55,57]integer semicolon[57,58] ident[58,75] colon[75,76] dimension[76,79|76,77|77,79]integer right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[1,80]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,34] name="supports" name[3,11] block[23,34]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: SimpleBlock[12,23] value="("
        value[0]: Ident[13,18] value="color"
        value[1]: Colon[18,19] value=":"
        value[2]: Ident[19,22] value="red"
      declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
    declarations[0]: Declaration[34,57] name="margin-inline-start" name[34,53] value[54,57]
      value: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
    declarations[1]: Declaration[58,79] name="margin-inline-end" name[58,75] value[76,79]
      value: Dimension[76,79] name="px" value=2 integer name[77,79] value[76,77]
```

## prints {"mode":"beautify"}: code

```
a {
  @supports (color: red) {
    color: red;
  }
  margin-inline-start: 1px;
  margin-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{@supports(color:red){color:red}margin-inline:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{@supports (color:red){color:red}margin-inline-start:1px;margin-inline-end:2px}
```
