## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] dimension[14,18|14,16|16,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] dimension[21,25|21,23|23,25]integer semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="margin" name[4,10] value[12,25]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="px" value=-1 integer name[16,18] value[14,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Number[19,20] value=0 integer value[19,20]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Dimension[21,25] name="px" value=-1 integer name[23,25] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 -1px 0 -1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0-1px}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 -1px 0 -1px; }
```
