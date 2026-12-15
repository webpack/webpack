## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,14|14,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="margin" name[4,10] value[12,24]
      value[0]: Dimension[12,17] name="pix" value=10 integer name[14,17] value[12,14]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="+"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,24] name="px" value=10 integer name[22,24] value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10pix + 10px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10pix+ 10px}
```

## prints {"mode":"copy"}: code

```
a { margin: 10pix + 10px; }
```
