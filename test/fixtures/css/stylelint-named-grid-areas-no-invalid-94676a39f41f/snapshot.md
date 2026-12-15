## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] comment[25,40|27,38|25,27]/* whitespace[40,41] string[41,43|42,42] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="grid-template-areas" name[4,23] value[41,43]
      value: String[41,43] value[42,42]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: /* "comment" */ "";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:""}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: /* "comment" */ ""; }
```
