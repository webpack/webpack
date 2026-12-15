## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] whitespace[18,19] ident[19,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font-weight" name[2,13] value[14,23]
      value[0]: Ident[14,18] value="bold"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,23] value="bold"
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: bold bold;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:bold bold}
```

## prints {"mode":"copy"}: code

```
a{font-weight:bold bold}
```
