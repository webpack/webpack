## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] left-curly-bracket[2,3] ident[3,7] right-curly-bracket[7,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Delim[1,2] value="@"
      value[1]: SimpleBlock[2,8] value="{"
        value: Ident[3,7] value="attr"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[@{attr}] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[@{attr}]{color:red}
```

## prints {"mode":"copy"}: code

```
[@{attr}]{color:red}
```
