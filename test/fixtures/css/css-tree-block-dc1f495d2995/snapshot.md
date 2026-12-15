## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,6|3,6] left-curly-bracket[6,7] right-curly-bracket[7,8] ident[8,12] colon[12,13] number[13,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,8] name="foo" name[3,6] block[6,8]
    declarations: Declaration[8,16] name="test" name[8,12] value[13,16]
      value: Number[13,16] value=123 integer value[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  @foo {
  }
  test: 123;
}

```

## prints {"mode":"minify"}: code

```
a{@foo{}test:123}
```

## prints {"mode":"copy"}: code

```
a{@foo{}test:123}
```
