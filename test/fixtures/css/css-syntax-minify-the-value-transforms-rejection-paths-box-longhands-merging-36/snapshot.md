## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number semicolon[24,25] ident[25,41] colon[41,42] dimension[42,45|42,44|44,45]number right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="transition" name[2,12] value[13,24]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
    declarations[1]: Declaration[25,45] name="transition-delay" name[25,41] value[42,45]
      value: Dimension[42,45] name="s" value=0.1 name[44,45] value[42,44]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s;transition-delay:.1s}
```
