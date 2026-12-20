## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] at-keyword[6,11|7,11] whitespace[11,12] ident[12,15] left-curly-bracket[15,16] at-keyword[16,21|17,21] whitespace[21,22] ident[22,25] left-curly-bracket[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[5,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    rules: AtRule[6,28] name="test" name[7,11] block[15,28]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,15] value="foo"
      rules: AtRule[16,27] name="test" name[17,21] block[25,27]
        prelude[0]: Whitespace[21,22] value=" "
        prelude[1]: Ident[22,25] value="foo"
```

## prints {"mode":"beautify"}: code

```
.test {
  @test foo {
    @test foo {
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.test{@test foo{@test foo{}}}
```

## prints {"mode":"copy"}: code

```
.test{@test foo{@test foo{}}}
```
