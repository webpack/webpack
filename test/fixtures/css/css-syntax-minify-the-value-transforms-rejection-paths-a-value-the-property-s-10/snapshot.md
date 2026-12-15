## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] dimension[17,21|17,18|18,21]integer whitespace[21,22] dimension[22,26|22,23|23,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="padding-inline" name[2,16] value[17,26]
      value[0]: Dimension[17,21] name="rem" value=1 integer name[18,21] value[17,18]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Dimension[22,26] name="rem" value=1 integer name[23,26] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 1rem 1rem;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:1rem}
```

## prints {"mode":"copy"}: code

```
a{padding-inline:1rem 1rem}
```
