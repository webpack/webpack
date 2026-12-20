## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="--baz" name[1,6] block[7,15]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,13] block[11,13]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
@--baz {
  & {
  }
}

```

## prints {"mode":"minify"}: code

```
@--baz{}
```

## prints {"mode":"copy"}: code

```
@--baz { & {} }
```
