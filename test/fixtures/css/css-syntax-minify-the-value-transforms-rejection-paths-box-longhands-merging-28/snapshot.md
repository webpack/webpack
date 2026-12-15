## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number semicolon[20,21] ident[21,40] colon[40,41] ident[41,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="transition" name[2,12] value[13,20]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.2 name[19,20] value[17,19]
    declarations[1]: Declaration[21,48] name="transition-property" name[21,40] value[41,48]
      value: Ident[41,48] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0.2s;
  transition-property: opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.2s}
```

## prints {"mode":"copy"}: code

```
a{transition:all .2s;transition-property:opacity}
```
