## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,28] comma[28,29] ident[29,34] whitespace[34,35] dimension[35,37|35,36|36,37]integer whitespace[37,38] ident[38,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="transition" name[2,12] value[13,42]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Comma[28,29] value=","
      value[6]: Ident[29,34] value="color"
      value[7]: Whitespace[34,35] value=" "
      value[8]: Dimension[35,37] name="s" value=1 integer name[36,37] value[35,36]
      value[9]: Whitespace[37,38] value=" "
      value[10]: Ident[38,42] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 1s ease,
    color 1s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s,color 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s ease,color 1s ease}
```
