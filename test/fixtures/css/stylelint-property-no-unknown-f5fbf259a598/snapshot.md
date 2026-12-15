## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] number[18,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="layer" name[1,6] block[7,24]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Ident[9,10] value="a"
      prelude[1]: Whitespace[10,11] value=" "
      declarations: Declaration[13,19] name="foo" name[13,16] value[18,19]
        value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
@layer {
  a {
    foo: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{a{foo:1}}
```

## prints {"mode":"copy"}: code

```
@layer { a { foo: 1; } }
```
