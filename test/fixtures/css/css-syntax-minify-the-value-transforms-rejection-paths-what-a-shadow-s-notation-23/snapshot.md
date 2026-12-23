## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] percentage[21,23|21,22]integer percentage[23,25|23,24]integer ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="box-shadow" name[2,12] value[13,28]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Percentage[21,23] value=0 integer value[21,22]
      value[5]: Percentage[23,25] value=0 integer value[23,24]
      value[6]: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 1px 1px 0% 0%red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:1px 1px 0%0%red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:1px 1px 0%0%red}
```
