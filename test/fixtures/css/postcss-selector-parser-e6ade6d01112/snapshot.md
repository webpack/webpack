## tokenizes: tokens

```
ident[0,6] colon[6,7] colon[7,8] string[8,15|9,14] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,6] value="button"
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Colon[7,8] value=":"
    prelude[3]: String[8,15] value="after" value[9,14]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
button::"after" {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
button::"after"{color:red}
```

## prints {"mode":"copy"}: code

```
button::"after"{color:red}
```
