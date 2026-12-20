## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="property" name[4,12] value[14,29]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
      value[5]: Whitespace[25,26] value=" "
      value[6]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  property: 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{property:1px 1px 1px 1px}
```

## prints {"mode":"copy"}: code

```
a { property: 1px 1px 1px 1px; }
```
