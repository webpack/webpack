## tokenizes: tokens

```
delim[0,1] ident[1,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,22] value="00000"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
".\\30 \\30\r\\30\r\n\\30\n\\30\f  {\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
.\30 0000{color:red}
```

## prints {"mode":"copy"}: code

```
".\\30 \\30\r\\30\r\n\\30\n\\30\f{color:red}"
```
