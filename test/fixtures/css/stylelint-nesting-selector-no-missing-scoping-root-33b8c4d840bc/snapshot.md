## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] delim[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="--bar-baz" name[1,10] block[15,23]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="qux"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,21] block[19,21]
      prelude[0]: Delim[17,18] value="&"
      prelude[1]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@--bar-baz qux {
  & {
  }
}

```

## prints {"mode":"minify"}: code

```
@--bar-baz qux{}
```

## prints {"mode":"copy"}: code

```
@--bar-baz qux { & {} }
```
