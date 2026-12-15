## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="text-decoration" name[2,17] value[18,22]
      value: Ident[18,22] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: none;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:none}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:none}
```
