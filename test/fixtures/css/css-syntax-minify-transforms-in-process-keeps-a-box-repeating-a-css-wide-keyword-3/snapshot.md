## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,14] whitespace[14,15] ident[15,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="margin" name[2,8] value[9,20]
      value[0]: Ident[9,14] value="unset"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,20] value="unset"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: unset unset;
}

```

## prints {"mode":"minify"}: code

```
a{margin:unset unset}
```

## prints {"mode":"copy"}: code

```
a{margin:unset unset}
```
