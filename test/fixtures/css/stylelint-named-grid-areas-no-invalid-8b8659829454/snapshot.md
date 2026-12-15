## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] delim[29,30] whitespace[30,31] ident[31,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer whitespace[39,40] ident[40,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="grid-template-areas" name[4,23] value[25,44]
      value[0]: Dimension[25,28] name="fr" value=1 integer name[26,28] value[25,26]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Delim[29,30] value="/"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,35] value="auto"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Dimension[36,39] name="fr" value=1 integer name[37,39] value[36,37]
      value[7]: Whitespace[39,40] value=" "
      value[8]: Ident[40,44] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: 1fr / auto 1fr auto;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:1fr/auto 1fr auto}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: 1fr / auto 1fr auto; }
```
