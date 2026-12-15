## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[5,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,27] name="my-other-property" name[7,24] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
.foo {
  my-other-property: 1;
}

```

## prints {"mode":"minify"}: code

```
.foo{my-other-property:1}
```

## prints {"mode":"copy"}: code

```
.foo { my-other-property: 1; }
```
