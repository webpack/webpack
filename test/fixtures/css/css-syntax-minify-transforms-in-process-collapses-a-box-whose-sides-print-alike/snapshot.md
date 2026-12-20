## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] dimension[13,21|13,18|18,21]number whitespace[21,22] dimension[22,26|22,23|23,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="margin" name[2,8] value[9,26]
      value[0]: Dimension[9,12] name="em" value=0 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,21] name="rem" value=-0.25 name[18,21] value[13,18]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,26] name="rem" value=0 integer name[23,26] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0em -0.25rem 0rem;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0-.25rem}
```

## prints {"mode":"copy"}: code

```
a{margin:0em -0.25rem 0rem}
```
