## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] ident[29,34] comma[34,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer whitespace[39,40] dimension[40,44|40,41|41,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="background-position" name[4,23] value[25,44]
      value[0]: Ident[25,28] value="top"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,34] value="right"
      value[3]: Comma[34,35] value=","
      value[4]: Whitespace[35,36] value=" "
      value[5]: Dimension[36,39] name="em" value=1 integer name[37,39] value[36,37]
      value[6]: Whitespace[39,40] value=" "
      value[7]: Dimension[40,44] name="rem" value=5 integer name[41,44] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    top right,
    1em 5rem;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%0%,1em 5rem}
```

## prints {"mode":"copy"}: code

```
a { background-position: top right, 1em 5rem; }
```
