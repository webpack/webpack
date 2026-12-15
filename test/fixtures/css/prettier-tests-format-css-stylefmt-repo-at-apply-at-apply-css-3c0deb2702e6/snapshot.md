## tokenizes: tokens

```
delim[0,1] ident[1,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,18] ident[18,33] whitespace[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,39] block[8,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="toolbar"
    rules: AtRule[9,36] name="apply" name[10,15]
      prelude[0]: Whitespace[15,18] value="   "
      prelude[1]: Ident[18,33] value="--toolbar-theme"
      prelude[2]: Whitespace[33,36] value="   "
```

## prints {"mode":"beautify"}: code

```
.toolbar {
  @apply --toolbar-theme;
}

```

## prints {"mode":"minify"}: code

```
.toolbar{@apply --toolbar-theme}
```

## prints {"mode":"copy"}: code

```
.toolbar{@apply   --toolbar-theme   ;
}

```
