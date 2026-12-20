## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,10]integer semicolon[10,11] at-keyword[11,15|12,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="test" name[2,6] value[7,10]
      value: Number[7,10] value=123 integer value[7,10]
    rules: AtRule[11,17] name="foo" name[12,15] block[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  test: 123;
  @foo {
  }
}

```

## prints {"mode":"minify"}: code

```
a{test:123;@foo{}}
```

## prints {"mode":"copy"}: code

```
a{test:123;@foo{}}
```
