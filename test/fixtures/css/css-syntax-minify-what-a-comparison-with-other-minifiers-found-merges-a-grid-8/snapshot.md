## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] string[16,19|17,18] dimension[19,22|19,20|20,22]integer delim[22,23] dimension[23,26|23,24|24,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="grid-template" name[2,15] value[16,26]
      value[0]: String[16,19] value="a" value[17,18]
      value[1]: Dimension[19,22] name="fr" value=2 integer name[20,22] value[19,20]
      value[2]: Delim[22,23] value="/"
      value[3]: Dimension[23,26] name="fr" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: "a" 2fr/1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"2fr/1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template:"a"2fr/1fr}
```
