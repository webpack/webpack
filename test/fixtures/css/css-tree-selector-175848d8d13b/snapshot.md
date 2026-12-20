## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] ident[3,5] right-square-bracket[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude: SimpleBlock[0,6] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,5] value="-b"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|-b] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|-b]{color:red}
```

## prints {"mode":"copy"}: code

```
[*|-b]{color:red}
```
