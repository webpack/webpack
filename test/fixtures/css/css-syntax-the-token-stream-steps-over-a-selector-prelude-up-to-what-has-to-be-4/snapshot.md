## tokenizes: tokens

```
ident[0,1] whitespace[1,2] url[2,8|6,7] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[10,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Url[2,8] value="x" value[6,7]
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Ident[9,10] value="b"
```

## prints {"mode":"beautify"}: code

```
a url(x) b {
}

```

## prints {"mode":"copy"}: code

```
a url(x) b{
```
