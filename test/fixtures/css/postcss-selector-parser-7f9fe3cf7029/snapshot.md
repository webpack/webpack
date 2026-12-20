## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] delim[3,4] ident[4,8] delim[8,9] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,3] value="ns"
      value[1]: Delim[3,4] value="|"
      value[2]: Ident[4,8] value="href"
      value[3]: Delim[8,9] value="^"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[ns|href^] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[ns|href^]{color:red}
```

## prints {"mode":"copy"}: code

```
[ns|href^]{color:red}
```
