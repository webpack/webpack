## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] dimension[11,16|11,13|13,16]integer right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,26] colon[26,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[18,35]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,17] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: Dimension[11,16] name="pix" value=10 integer name[13,16] value[11,13]
    prelude[2]: Whitespace[17,18] value=" "
    declarations: Declaration[20,32] name="margin" name[20,26] value[28,32]
      value: Dimension[28,32] name="px" value=10 integer name[30,32] value[28,30]
```

## prints {"mode":"beautify"}: code

```
input[type=10pix] {
  margin: 10px;
}

```

## prints {"mode":"minify"}: code

```
input[type=10pix]{margin:10px}
```

## prints {"mode":"copy"}: code

```
input[type=10pix] { margin: 10px; }
```
