## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] ident[2,6] right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude: SimpleBlock[0,7] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Ident[2,6] value="href"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
[|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[|href]{color:red}
```

## prints {"mode":"copy"}: code

```
[|href]{color:red}
```
