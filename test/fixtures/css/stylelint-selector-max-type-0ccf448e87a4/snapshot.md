## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,12|8,12] whitespace[12,13] delim[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[5,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: AtRule[7,17] name="nest" name[8,12] block[15,17]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Delim[13,14] value="&"
      prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  @nest & {
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{@nest &{}}
```

## prints {"mode":"copy"}: code

```
.foo { @nest & {} }
```
