## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,28] comma[28,29] ident[29,33] whitespace[33,34] dimension[34,36|34,35|35,36]integer whitespace[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="transition" name[2,12] value[13,41]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="ease"
      value[5]: Comma[28,29] value=","
      value[6]: Ident[29,33] value="ease"
      value[7]: Whitespace[33,34] value=" "
      value[8]: Dimension[34,36] name="s" value=1 integer name[35,36] value[34,35]
      value[9]: Whitespace[36,37] value=" "
      value[10]: Ident[37,41] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 1s ease,
    ease 1s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s,ease 1s ease}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s ease,ease 1s ease}
```
