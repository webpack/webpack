## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] delim[3,4] ident[4,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Ident[1,3] value="ns"
      value[1]: Delim[3,4] value="|"
      value[2]: Ident[4,8] value="href"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[ns|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[ns|href]{color:red}
```

## prints {"mode":"copy"}: code

```
[ns|href]{color:red}
```
