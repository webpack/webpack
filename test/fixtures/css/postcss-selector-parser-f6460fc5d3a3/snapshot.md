## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] right-square-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] ident[9,11] delim[11,12] ident[12,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: SimpleBlock[0,6] value="["
      value: Ident[1,5] value="href"
    prelude[1]: Whitespace[6,7] value=" "
    prelude[2]: Delim[7,8] value=">"
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Ident[9,11] value="h2"
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,16] value="test"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[href] > h2.test {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href]>h2.test{color:red}
```

## prints {"mode":"copy"}: code

```
[href] > h2.test{color:red}
```
