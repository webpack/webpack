## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] dimension[14,17|14,16|16,17]number comma[17,18] ident[18,19] dimension[19,22|19,21|21,22]number semicolon[22,23] ident[23,39] colon[39,40] dimension[40,43|40,42|42,43]number right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="transition" name[2,12] value[13,22]
      value[0]: Ident[13,14] value="a"
      value[1]: Dimension[14,17] name="s" value=0.2 name[16,17] value[14,16]
      value[2]: Comma[17,18] value=","
      value[3]: Ident[18,19] value="b"
      value[4]: Dimension[19,22] name="s" value=0.3 name[21,22] value[19,21]
    declarations[1]: Declaration[23,43] name="transition-delay" name[23,39] value[40,43]
      value: Dimension[40,43] name="s" value=0.1 name[42,43] value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    a 0.2s,
    b 0.3s;
  transition-delay: 0.1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a.2s,b.3s;transition-delay:.1s}
```

## prints {"mode":"copy"}: code

```
a{transition:a.2s,b.3s;transition-delay:.1s}
```
