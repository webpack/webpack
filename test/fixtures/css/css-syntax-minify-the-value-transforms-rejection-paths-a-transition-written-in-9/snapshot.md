## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer comma[23,24] ident[24,29] whitespace[29,30] dimension[30,32|30,31|31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transition" name[2,12] value[13,32]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=2 integer name[22,23] value[21,22]
      value[3]: Comma[23,24] value=","
      value[4]: Ident[24,29] value="color"
      value[5]: Whitespace[29,30] value=" "
      value[6]: Dimension[30,32] name="s" value=3 integer name[31,32] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 2s,
    color 3s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 2s,color 3s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 2s,color 3s}
```
