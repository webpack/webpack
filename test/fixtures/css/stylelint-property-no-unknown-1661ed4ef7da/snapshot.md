## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,22] colon[22,23] whitespace[23,24] number[24,25]integer semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[5,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,25] name="not-my-property" name[7,22] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
.foo {
  not-my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
.foo{not-my-property:1}
```

## prints {"mode":"copy"}: code

```
.foo { not-my-property: 1; }
```
