## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,11] delim[11,12] ident[12,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude: SimpleBlock[0,17] value="["
      value[0]: Ident[1,11] value="1#2"
      value[1]: Delim[11,12] value="|"
      value[2]: Ident[12,16] value="href"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[\31 \#\32 |href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[\31\#2|href]{color:red}
```

## prints {"mode":"copy"}: code

```
[\31 \#\32 |href]{color:red}
```
