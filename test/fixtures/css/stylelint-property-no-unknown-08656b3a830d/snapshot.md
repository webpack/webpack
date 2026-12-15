## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] whitespace[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,39] colon[39,40] whitespace[40,41] number[41,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[26,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Ident[20,24] value="grid"
    prelude[2]: Whitespace[25,26] value=" "
    declarations: Declaration[28,42] name="my-property" name[28,39] value[41,42]
      value: Number[41,42] value=1 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){my-property:1}
```

## prints {"mode":"copy"}: code

```
@supports (display: grid) { my-property: 1; }
```
