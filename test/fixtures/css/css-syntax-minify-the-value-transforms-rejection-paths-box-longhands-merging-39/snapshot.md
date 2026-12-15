## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number semicolon[24,25] ident[25,44] colon[44,45] dimension[45,48|45,47|47,48]number right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="transition" name[2,12] value[13,24]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
    declarations[1]: Declaration[25,48] name="transition-duration" name[25,44] value[45,48]
      value: Dimension[45,48] name="s" value=0.3 name[47,48] value[45,47]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s;
  transition-duration: 0.3s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.3s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s;transition-duration:.3s}
```
