## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] dimension[14,17|14,16|16,17]number whitespace[17,18] ident[18,24] whitespace[24,25] ident[25,39] semicolon[39,40] ident[40,56] colon[56,57] dimension[57,60|57,59|59,60]number right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,39] name="transition" name[2,12] value[13,39]
      value[0]: Ident[13,14] value="a"
      value[1]: Dimension[14,17] name="s" value=0.2 name[16,17] value[14,16]
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,24] value="normal"
      value[4]: Whitespace[24,25] value=" "
      value[5]: Ident[25,39] value="allow-discrete"
    declarations[1]: Declaration[40,60] name="transition-delay" name[40,56] value[57,60]
      value: Dimension[57,60] name="s" value=0.1 name[59,60] value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a 0.2s normal allow-discrete;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a.2s normal allow-discrete;transition-delay:.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:a.2s normal allow-discrete;transition-delay:.1s}
```
