## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] at-keyword[6,11|7,11] semicolon[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[5,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    rules: AtRule[6,11] name="test" name[7,11]
```

## prints {"mode":"beautify"}: code

```
.test {
  @test;
}

```

## prints {"mode":"minify"}: code

```
.test{@test}
```

## prints {"mode":"copy"}: code

```
.test{@test;}
```
