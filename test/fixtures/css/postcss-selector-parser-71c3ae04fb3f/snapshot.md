## tokenizes: tokens

```
whitespace[0,1] left-square-bracket[1,2] whitespace[2,4] ident[4,11] delim[11,12] ident[12,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[1,28] block[17,28]
    prelude: SimpleBlock[1,17] value="["
      value[0]: Whitespace[2,4] value="  "
      value[1]: Ident[4,11] value="postcss"
      value[2]: Delim[11,12] value="|"
      value[3]: Ident[12,16] value="href"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[postcss|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[postcss|href]{color:red}
```

## prints {"mode":"copy"}: code

```
 [  postcss|href]{color:red}
```
