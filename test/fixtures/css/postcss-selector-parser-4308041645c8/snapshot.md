## tokenizes: tokens

```
delim[0,1] ident[1,5] delim[5,6] ident[6,9] delim[9,10] left-parenthesis[10,11] ident[11,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="icon"
    prelude[2]: Delim[5,6] value="."
    prelude[3]: Ident[6,9] value="is-"
    prelude[4]: Delim[9,10] value="$"
    prelude[5]: SimpleBlock[10,19] value="("
      value: Ident[11,18] value="network"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
.icon.is-$(network) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.icon.is-$(network){color:red}
```

## prints {"mode":"copy"}: code

```
.icon.is-$(network){color:red}
```
