## tokenizes: tokens

```
delim[0,1] ident[1,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,16] value="[attr=value]"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
.\[attr\=value\] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.\[attr\=value\]{color:red}
```

## prints {"mode":"copy"}: code

```
.\[attr\=value\]{color:red}
```
