## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,16|13,15]integer semicolon[16,17] whitespace[17,18] ident[18,39] colon[39,40] whitespace[40,41] percentage[41,44|41,43]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="opacity" name[4,11] value[13,16]
      value: Percentage[13,16] value=10 integer value[13,15]
    declarations[1]: Declaration[18,44] name="shape-image-threshold" name[18,39] value[41,44]
      value: Percentage[41,44] value=50 integer value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 10%;
  shape-image-threshold: 50%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.1;shape-image-threshold:.5}
```

## prints {"mode":"copy"}: code

```
a { opacity: 10%; shape-image-threshold: 50%; }
```
