## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] ident[14,17] semicolon[17,18] whitespace[18,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[6,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    prelude[2]: Whitespace[5,6] value="\n"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
.test {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.test{color:red}
```

## prints {"mode":"copy"}: code

```
".test\n{\rcolor:red;\r\n}"
```
