## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,29|25,26|26,29]integer whitespace[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="box-shadow" name[2,12] value[13,33]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,24] name="em" value=0 integer name[22,24] value[21,22]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Dimension[25,29] name="rem" value=0 integer name[26,29] value[25,26]
      value[7]: Whitespace[29,30] value=" "
      value[8]: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 1px 1px 0em 0rem red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:1px 1px red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:1px 1px 0em 0rem red}
```
