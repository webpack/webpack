## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] ident[31,34] whitespace[34,35] percentage[35,38|35,37]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="background-position" name[2,21] value[22,38]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,30] name="em" value=1 integer name[28,30] value[27,28]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,34] value="top"
      value[5]: Whitespace[34,35] value=" "
      value[6]: Percentage[35,38] value=50 integer value[35,37]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left 1em top 50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:left 1em top 50%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left 1em top 50%}
```
