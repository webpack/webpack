## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="margin" name[4,10] value[12,31]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
      value[5]: Whitespace[23,24] value=" "
      value[6]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
      value[7]: Whitespace[27,28] value=" "
      value[8]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 1px 1px 1px 1px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px 1px 1px 1px 1px; }
```
