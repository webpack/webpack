## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] comma[13,14] ident[14,21] whitespace[21,22] dimension[22,24|22,23|23,24]integer whitespace[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transition" name[2,12] value[13,29]
      value[0]: Comma[13,14] value=","
      value[1]: Ident[14,21] value="opacity"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Dimension[22,24] name="s" value=1 integer name[23,24] value[22,23]
      value[4]: Whitespace[24,25] value=" "
      value[5]: Ident[25,29] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: , opacity 1s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:,opacity 1s ease}
```

## prints {"mode":"copy"}: code

```
a{transition:,opacity 1s ease}
```
