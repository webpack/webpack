## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,27] semicolon[27,28] whitespace[28,29] ident[29,41] colon[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="border-block" name[4,16] value[18,27]
      value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,27] value="solid"
    declarations[1]: Declaration[29,46] name="border-width" name[29,41] value[43,46]
      value: Dimension[43,46] name="px" value=2 integer name[44,46] value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  border-block: 1px solid;
  border-width: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{border-block:1px solid;border-width:2px}
```

## prints {"mode":"copy"}: code

```
a { border-block: 1px solid; border-width: 2px; }
```
