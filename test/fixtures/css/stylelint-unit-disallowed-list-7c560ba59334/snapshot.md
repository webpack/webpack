## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,20] colon[20,21] whitespace[21,22] dimension[22,26|22,24|24,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[12,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="hover10px"
    prelude[3]: Whitespace[11,12] value=" "
    declarations: Declaration[14,26] name="margin" name[14,20] value[22,26]
      value: Dimension[22,26] name="em" value=10 integer name[24,26] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a:hover10px {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
a:hover10px{margin:10em}
```

## prints {"mode":"copy"}: code

```
a:hover10px { margin: 10em; }
```
