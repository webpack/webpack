## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,10] value="from"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a from;
}

```

## prints {"mode":"minify"}: code

```
a{p:a from}
```

## prints {"mode":"copy"}: code

```
a{p:a from}
```
