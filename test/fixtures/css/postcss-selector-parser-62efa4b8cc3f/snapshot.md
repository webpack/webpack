## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] whitespace[2,3] delim[3,4] ident[4,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Whitespace[2,3] value=" "
      value[2]: Delim[3,4] value="|"
      value[3]: Ident[4,8] value="href"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[* |href]{color:red}
```

## prints {"mode":"copy"}: code

```
[* |href]{color:red}
```
