## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,12|4,12] left-parenthesis[12,13] whitespace[13,14] left-parenthesis[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="P"
    rules: AtRule[3,15] name="SUPPORTS" name[4,12]
      prelude: SimpleBlock[12,15] value="("
        value[0]: Whitespace[13,14] value=" "
        value[1]: SimpleBlock[14,15] value="("
```

## prints {"mode":"beautify"}: code

```
.P {
  @supports (());
}

```

## prints {"mode":"minify"}: code

```
.P{@supports()}
```

## prints {"mode":"copy"}: code

```
.P{@SUPPORTS( (
```
