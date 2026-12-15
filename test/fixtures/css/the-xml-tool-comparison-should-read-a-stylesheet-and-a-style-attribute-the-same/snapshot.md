## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] ident[5,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[4,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="dot"
    declarations: Declaration[5,13] name="fill" name[5,9] value[10,13]
      value: Ident[10,13] value="red"
```

## prints {"mode":"beautify"}: code

```
.dot {
  fill: red;
}

```

## prints {"mode":"minify"}: code

```
.dot{fill:red}
```

## prints {"mode":"copy"}: code

```
.dot{fill:red}
```
