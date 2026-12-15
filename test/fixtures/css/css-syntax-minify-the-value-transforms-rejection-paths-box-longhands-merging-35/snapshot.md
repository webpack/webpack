## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number semicolon[24,25] ident[25,44] colon[44,45] ident[45,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="transition" name[2,12] value[13,24]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.2 name[23,24] value[21,23]
    declarations[1]: Declaration[25,59] name="transition-behavior" name[25,44] value[45,59]
      value: Ident[45,59] value="allow-discrete"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.2s;
  transition-behavior: allow-discrete;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s allow-discrete}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .2s;transition-behavior:allow-discrete}
```
