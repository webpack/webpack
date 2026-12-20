## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] number[25,26]integer whitespace[26,27] dimension[27,31|27,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="background-position" name[4,23] value[25,31]
      value[0]: Number[25,26] value=0 integer value[25,26]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 0 10px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0 10px}
```

## prints {"mode":"copy"}: code

```
a { background-position: 0 10px; }
```
