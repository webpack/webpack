## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="counter-style" name[1,14] block[19,30]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,18] value="foo"
    prelude[2]: Whitespace[18,19] value=" "
    declarations: Declaration[21,27] name="bar" name[21,24] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
@counter-style foo {
  bar: 0;
}

```

## prints {"mode":"minify"}: code

```
@counter-style foo{bar:0}
```

## prints {"mode":"copy"}: code

```
@counter-style foo { bar: 0; }
```
