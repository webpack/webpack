## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] dimension[11,15|11,13|13,15]integer right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[17,34]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,16] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    prelude[2]: Whitespace[16,17] value=" "
    declarations: Declaration[19,31] name="margin" name[19,25] value[27,31]
      value: Dimension[27,31] name="em" value=10 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
input[type=10px] {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
input[type=10px]{margin:10em}
```

## prints {"mode":"copy"}: code

```
input[type=10px] { margin: 10em; }
```
