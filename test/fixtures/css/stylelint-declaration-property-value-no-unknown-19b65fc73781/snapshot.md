## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="display" name[4,11] value[13,18]
      value: Ident[13,18] value="fixed"
```

## prints {"mode":"beautify"}: code

```
a {
  display: fixed;
}

```

## prints {"mode":"minify"}: code

```
a{display:fixed}
```

## prints {"mode":"copy"}: code

```
a { display: fixed }
```
