## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,6|3,6] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] semicolon[10,11] ident[11,15] colon[15,16] number[16,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,10] name="foo" name[3,6]
      prelude[0]: Whitespace[6,7] value=" "
      prelude[1]: Ident[7,8] value="a"
      prelude[2]: Whitespace[8,9] value=" "
      prelude[3]: Ident[9,10] value="b"
    declarations: Declaration[11,19] name="test" name[11,15] value[16,19]
      value: Number[16,19] value=123 integer value[16,19]
```

## prints {"mode":"beautify"}: code

```
a {
  @foo a b;
  test: 123;
}

```

## prints {"mode":"minify"}: code

```
a{@foo a b;test:123}
```

## prints {"mode":"copy"}: code

```
a{@foo a b;test:123}
```
