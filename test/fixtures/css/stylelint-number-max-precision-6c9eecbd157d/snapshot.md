## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,24|9,14|14,24]number semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="top" name[4,7] value[9,24]
      value: Dimension[9,24] name="other-unit" value=6.123 name[14,24] value[9,14]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 6.123other-unit;
}

```

## prints {"mode":"minify"}: code

```
a{top:6.123other-unit}
```

## prints {"mode":"copy"}: code

```
a { top: 6.123other-unit; }
```
