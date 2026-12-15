## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] whitespace[19,20] dimension[20,24|20,23|23,24]number whitespace[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transition" name[2,12] value[13,29]
      value[0]: Ident[13,19] value="height"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,24] name="s" value=0.35 name[23,24] value[20,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,29] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: height 0.35s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:height.35s}
```

## prints {"mode":"copy"}: code

```
a{transition:height .35s ease}
```
