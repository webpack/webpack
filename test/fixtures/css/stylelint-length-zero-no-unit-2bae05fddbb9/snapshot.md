## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,25|21,22|22,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="padding" name[4,11] value[13,29]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,25] name="rem" value=0 integer name[22,25] value[21,22]
      value[5]: Whitespace[25,26] value=" "
      value[6]: Dimension[26,29] name="px" value=3 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 1px 2px 0rem 3px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1px 2px 0 3px}
```

## prints {"mode":"copy"}: code

```
a { padding: 1px 2px 0rem 3px; }
```
