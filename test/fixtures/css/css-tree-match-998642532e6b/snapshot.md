## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value[0]: Ident[4,5] value="c"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  p: c b;
}

```

## prints {"mode":"minify"}: code

```
a{p:c b}
```

## prints {"mode":"copy"}: code

```
a{p:c b}
```
