## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] comment[26,39|28,37|26,28]/* ident[39,40] left-curly-bracket[40,41] ident[41,42] colon[42,43] ident[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="width" name[15,20] value[21,24]
        value: Dimension[21,24] name="px" value=3 integer name[22,24] value[21,22]
  rules[1]: QualifiedRule[39,45] block[40,45]
    prelude: Ident[39,40] value="a"
    declarations: Declaration[41,44] name="b" name[41,42] value[43,44]
      value: Ident[43,44] value="c"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    width: 3px;
  }
} /*! banner */
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
@media print{a{width:3px}}/*! banner */a{b:c}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@media print{a{width:3px}}/*! banner */a{b:c}
```

## prints {"mode":"copy"}: code

```
@media print{a{width:3px}}/*! banner */a{b:c}
```
