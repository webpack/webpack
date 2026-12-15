## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] whitespace[15,16] ident[16,20] whitespace[20,21] ident[21,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,52] whitespace[52,53] dimension[53,56|53,55|55,56]number whitespace[56,57] dimension[57,59|57,58|58,59]integer right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="border" name[2,8] value[9,33]
      value[0]: Ident[9,15] value="medium"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="none"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,33] value="currentcolor"
    declarations[1]: Declaration[34,59] name="transition" name[34,44] value[45,59]
      value[0]: Ident[45,52] value="opacity"
      value[1]: Whitespace[52,53] value=" "
      value[2]: Dimension[53,56] name="s" value=0.3 name[55,56] value[53,55]
      value[3]: Whitespace[56,57] value=" "
      value[4]: Dimension[57,59] name="s" value=0 integer name[58,59] value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  border: medium none currentcolor;
  transition: opacity 0.3s 0s;
}

```

## prints {"mode":"minify"}: code

```
a{border:none;transition:opacity.3s}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
a{border:medium none currentcolor;transition:opacity.3s 0s}
```

## prints {"mode":"copy"}: code

```
a{border:medium none currentcolor;transition:opacity .3s 0s}
```
