## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,24] whitespace[24,25] ident[25,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="place-content" name[2,15] value[16,33]
      value[0]: Ident[16,24] value="baseline"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,33] value="baseline"
```

## prints {"mode":"beautify"}: code

```
a {
  place-content: baseline baseline;
}

```

## prints {"mode":"minify"}: code

```
a{place-content:baseline baseline}
```

## prints {"mode":"copy"}: code

```
a{place-content:baseline baseline}
```
