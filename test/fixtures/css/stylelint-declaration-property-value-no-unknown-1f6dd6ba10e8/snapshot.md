## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,24] whitespace[24,25] ident[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="view-timeline" name[4,17] value[19,26]
      value[0]: Ident[19,24] value="--bar"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,26] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  view-timeline: --bar x;
}

```

## prints {"mode":"minify"}: code

```
a{view-timeline:--bar x}
```

## prints {"mode":"copy"}: code

```
a { view-timeline: --bar x; }
```
