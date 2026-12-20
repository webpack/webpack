## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,13|13,17]integer whitespace[17,18] dimension[18,23|18,19|19,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value[0]: Dimension[12,17] name="vmin" value=1 integer name[13,17] value[12,13]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,23] name="vmax" value=1 integer name[19,23] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1vmin 1vmax;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1vmin 1vmax}
```

## prints {"mode":"copy"}: code

```
a { margin: 1vmin 1vmax; }
```
