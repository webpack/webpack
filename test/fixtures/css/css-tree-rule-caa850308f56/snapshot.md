## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] at-keyword[6,11|7,11] whitespace[11,12] ident[12,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    rules: AtRule[6,20] name="test" name[7,11] block[15,20]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,15] value="foo"
      declarations: Declaration[16,19] name="a" name[16,17] value[18,19]
        value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
.test {
  @test foo {
    a: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.test{@test foo{a:1}}
```

## prints {"mode":"copy"}: code

```
.test{@test foo{a:1}}
```
