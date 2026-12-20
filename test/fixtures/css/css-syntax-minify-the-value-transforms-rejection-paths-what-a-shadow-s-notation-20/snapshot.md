## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] ident[27,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="box-shadow" name[2,12] value[13,32]
      value[0]: Ident[13,18] value="inset"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,32] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: inset 1px 1px inset;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset 1px 1px inset}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:inset 1px 1px inset}
```
