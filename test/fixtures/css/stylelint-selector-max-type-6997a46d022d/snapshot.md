## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[5,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,11] block[9,11]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & {} }
```
