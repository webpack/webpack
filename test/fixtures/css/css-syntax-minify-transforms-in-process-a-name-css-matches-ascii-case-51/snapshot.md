## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="white-space" name[2,13] value[14,22]
      value: Ident[14,22] value="PRE-WRAP"
```

## prints {"mode":"beautify"}: code

```
a {
  white-space: pre-wrap;
}

```

## prints {"mode":"minify"}: code

```
a{white-space:pre-wrap}
```

## prints {"mode":"copy"}: code

```
a{white-space:PRE-WRAP}
```
