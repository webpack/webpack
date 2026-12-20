## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,22|9,20|20,22]number semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="top" name[4,7] value[9,22]
      value: Dimension[9,22] name="px" value=0.123456789 name[20,22] value[9,20]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0.123456789px;
}

```

## prints {"mode":"minify"}: code

```
a{top:.12345679px}
```

## prints {"mode":"copy"}: code

```
a { top: 0.123456789px; }

```
