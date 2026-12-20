## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,8] value="from"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,13] value="from"
```

## prints {"mode":"beautify"}: code

```
a {
  p: from from;
}

```

## prints {"mode":"minify"}: code

```
a{p:from from}
```

## prints {"mode":"copy"}: code

```
a{p:from from}
```
