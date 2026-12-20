## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] right-square-bracket[5,6] left-square-bracket[6,7] ident[7,12] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] right-square-bracket[18,19] whitespace[19,20] ident[20,22] whitespace[22,23] delim[23,24] whitespace[24,25] ident[25,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: SimpleBlock[0,6] value="["
      value: Ident[1,5] value="href"
    prelude[1]: SimpleBlock[6,13] value="["
      value: Ident[7,12] value="class"
    prelude[2]: SimpleBlock[13,19] value="["
      value: Ident[14,18] value="name"
    prelude[3]: Whitespace[19,20] value=" "
    prelude[4]: Ident[20,22] value="h1"
    prelude[5]: Whitespace[22,23] value=" "
    prelude[6]: Delim[23,24] value=">"
    prelude[7]: Whitespace[24,25] value=" "
    prelude[8]: Ident[25,27] value="h2"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
[href][class][name] h1 > h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href][class][name] h1>h2{color:red}
```

## prints {"mode":"copy"}: code

```
[href][class][name] h1 > h2{color:red}
```
