## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="foo" name[1,4] block[5,25]
    prelude: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,23] block[12,23]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,11] value="foo"
      prelude[2]: Whitespace[11,12] value=" "
      declarations: Declaration[14,20] name="bar" name[14,17] value[19,20]
        value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
@foo {
  .foo {
    bar: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@foo{.foo{bar:0}}
```

## prints {"mode":"copy"}: code

```
@foo { .foo { bar: 0; } }
```
