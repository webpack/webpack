## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] whitespace[24,25] ident[25,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="view-timeline" name[4,17] value[19,39]
      value[0]: Ident[19,24] value="--qux"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,31] value="inline"
      value[3]: Whitespace[31,32] value=" "
      value[4]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
      value[5]: Whitespace[35,36] value=" "
      value[6]: Dimension[36,39] name="px" value=2 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  view-timeline: --qux inline 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{view-timeline:--qux inline 1px 2px}
```

## prints {"mode":"copy"}: code

```
a { view-timeline: --qux inline 1px 2px; }
```
