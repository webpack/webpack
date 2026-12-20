## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,18] colon[18,19] whitespace[19,20] number[20,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[5,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,21] name="my-property" name[7,18] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
.foo {
  my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
.foo{my-property:1}
```

## prints {"mode":"copy"}: code

```
.foo { my-property: 1; }
```
