## tokenizes: tokens

```
delim[0,1] ident[1,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,19] value="<><<<>><>"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
.\<\>\<\<\<\>\>\<\> {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.\<\>\<\<\<\>\>\<\>{color:red}
```

## prints {"mode":"copy"}: code

```
.\<\>\<\<\<\>\>\<\>{color:red}
```
