## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,28] comma[28,29] comma[29,30] ident[30,35] whitespace[35,36] dimension[36,38|36,37|37,38]integer whitespace[38,39] ident[39,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="transition" name[2,12] value[13,43]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Comma[28,29] value=","
      value[6]: Comma[29,30] value=","
      value[7]: Ident[30,35] value="color"
      value[8]: Whitespace[35,36] value=" "
      value[9]: Dimension[36,38] name="s" value=2 integer name[37,38] value[36,37]
      value[10]: Whitespace[38,39] value=" "
      value[11]: Ident[39,43] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 1s ease, , color 2s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s ease,,color 2s ease}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s ease,,color 2s ease}
```
