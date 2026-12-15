## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] dimension[14,17|14,16|16,17]number comma[17,18] ident[18,19] dimension[19,22|19,21|21,22]number comma[22,23] ident[23,24] dimension[24,27|24,26|26,27]number semicolon[27,28] ident[28,44] colon[44,45] dimension[45,48|45,47|47,48]number comma[48,49] dimension[49,52|49,51|51,52]number right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="transition" name[2,12] value[13,27]
      value[0]: Ident[13,14] value="a"
      value[1]: Dimension[14,17] name="s" value=0.2 name[16,17] value[14,16]
      value[2]: Comma[17,18] value=","
      value[3]: Ident[18,19] value="b"
      value[4]: Dimension[19,22] name="s" value=0.3 name[21,22] value[19,21]
      value[5]: Comma[22,23] value=","
      value[6]: Ident[23,24] value="c"
      value[7]: Dimension[24,27] name="s" value=0.4 name[26,27] value[24,26]
    declarations[1]: Declaration[28,52] name="transition-delay" name[28,44] value[45,52]
      value[0]: Dimension[45,48] name="s" value=0.1 name[47,48] value[45,47]
      value[1]: Comma[48,49] value=","
      value[2]: Dimension[49,52] name="s" value=0.2 name[51,52] value[49,51]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    a 0.2s,
    b 0.3s,
    c 0.4s;
  transition-delay: 0.1s, 0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a.2s,b.3s,c.4s;transition-delay:.1s,.2s}
```

## prints {"mode":"copy"}: code

```
a{transition:a.2s,b.3s,c.4s;transition-delay:.1s,.2s}
```
