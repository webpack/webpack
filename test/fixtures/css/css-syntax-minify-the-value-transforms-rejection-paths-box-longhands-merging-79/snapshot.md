## tokenizes: tokens

```
delim[0,1] ident[1,11] whitespace[11,12] colon[12,13] ident[13,24] left-curly-bracket[24,25] ident[25,37] colon[37,38] dimension[38,44|38,42|42,44]number right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[24,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,11] value="opera-only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Ident[13,24] value="-o-prefocus"
    declarations: Declaration[25,44] name="word-spacing" name[25,37] value[38,44]
      value: Dimension[38,44] name="em" value=-0.43 name[42,44] value[38,42]
```

## prints {"mode":"beautify"}: code

```
.opera-only :-o-prefocus {
  word-spacing: -0.43em;
}

```

## prints {"mode":"minify"}: code

```
.opera-only :-o-prefocus{word-spacing:-.43em}
```

## prints {"mode":"copy"}: code

```
.opera-only :-o-prefocus{word-spacing:-.43em}
```
