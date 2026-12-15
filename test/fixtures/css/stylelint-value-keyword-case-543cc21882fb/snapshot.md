## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] ident[11,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,27] colon[27,28] whitespace[28,29] ident[29,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[18,37]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,17] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: Ident[11,16] value="block"
    prelude[2]: Whitespace[17,18] value=" "
    declarations: Declaration[20,34] name="display" name[20,27] value[29,34]
      value: Ident[29,34] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
input[type="block"] {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
input[type=block]{display:block}
```

## prints {"mode":"copy"}: code

```
input[type=block] { display: BLOCK; }
```
