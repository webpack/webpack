## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] comment[24,28|26,26|24,26]/* ident[28,31] comment[31,35|33,33|31,33]/* left-parenthesis[35,36] ident[36,39] colon[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] left-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="supports" name[1,9] block[44,58]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Ident[28,31] value="and"
    prelude[3]: SimpleBlock[35,44] value="("
      value[0]: Ident[36,39] value="gap"
      value[1]: Colon[39,40] value=":"
      value[2]: Dimension[40,43] name="px" value=1 integer name[41,43] value[40,41]
    rules: QualifiedRule[45,57] block[46,57]
      prelude: Ident[45,46] value="a"
      declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
        value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid)/**/and/**/(gap: 1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid)and/**/(gap:1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid)/**/and/**/(gap:1px){a{color:red}}
```
