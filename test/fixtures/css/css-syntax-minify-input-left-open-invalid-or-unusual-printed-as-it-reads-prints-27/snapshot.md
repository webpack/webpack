## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] percentage[22,24|22,23]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] dimension[29,32|29,30|30,32]integer right-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] delim[35,36] ident[36,37] comment[37,44|39,42|37,39]/* right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[12,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,33] block[14,33]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,32] name="margin" name[15,21] value[22,32]
        value[0]: Percentage[22,24] value=0 integer value[22,23]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
        value[3]: Whitespace[28,29] value=" "
        value[4]: Dimension[29,32] name="px" value=0 integer name[30,32] value[29,30]
    rules[1]: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
```

## parses: errors

```
warning[44,45]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    margin: 0% 1px 0px;
  }
  a {
    !x/* c */;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{margin:0%1px 0;!x/* c */}}
```

## prints {"transforms":{"mergeLonghands":false},"mode":"minify"}: code

```
@media print{a{margin:0%1px 0;!x/* c */}}
```

## prints {"mode":"copy"}: code

```
@media print{a{margin:0% 1px 0px}a{!x/* c */}
```
