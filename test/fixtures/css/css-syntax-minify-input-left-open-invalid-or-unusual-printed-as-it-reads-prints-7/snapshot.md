## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,12|4,12] left-parenthesis[12,13] whitespace[13,14] left-parenthesis[14,15] ident[15,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,17] name="supports" name[4,12]
      prelude: SimpleBlock[12,17] value="("
        value[0]: Whitespace[13,14] value=" "
        value[1]: SimpleBlock[14,17] value="("
          value: Ident[15,17] value="di"
```

## prints {"mode":"beautify"}: code

```
.p {
  @supports ((di));
}

```

## prints {"mode":"minify"}: code

```
.p{@supports(di)}
```

## prints {"mode":"copy"}: code

```
.p{@supports( (di
```
