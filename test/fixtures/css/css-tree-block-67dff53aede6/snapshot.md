## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,10]integer semicolon[10,11] at-keyword[11,15|12,15] whitespace[15,16] ident[16,17] whitespace[17,18] ident[18,19] semicolon[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="test" name[2,6] value[7,10]
      value: Number[7,10] value=123 integer value[7,10]
    rules: AtRule[11,19] name="foo" name[12,15]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,17] value="a"
      prelude[2]: Whitespace[17,18] value=" "
      prelude[3]: Ident[18,19] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  test: 123;
  @foo a b;
}

```

## prints {"mode":"minify"}: code

```
a{test:123;@foo a b}
```

## prints {"mode":"copy"}: code

```
a{test:123;@foo a b;}
```
