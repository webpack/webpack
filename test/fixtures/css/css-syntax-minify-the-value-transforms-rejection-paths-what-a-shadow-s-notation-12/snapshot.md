## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] ident[25,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="box-shadow" name[2,12] value[13,30]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Ident[25,30] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: red 1px 1px inset;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset red 1px 1px}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:red 1px 1px inset}
```
