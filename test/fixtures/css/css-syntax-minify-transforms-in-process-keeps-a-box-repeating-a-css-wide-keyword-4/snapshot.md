## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] whitespace[15,16] ident[16,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="margin" name[2,8] value[9,22]
      value[0]: Ident[9,15] value="revert"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,22] value="revert"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: revert revert;
}

```

## prints {"mode":"minify"}: code

```
a{margin:revert revert}
```

## prints {"mode":"copy"}: code

```
a{margin:revert revert}
```
