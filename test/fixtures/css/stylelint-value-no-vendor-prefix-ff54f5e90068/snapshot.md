## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,22] colon[22,23] whitespace[23,24] ident[24,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[5,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,45] name="list-style-type" name[7,22] value[24,45]
      value: Ident[24,45] value="-moz-hangul-consonant"
```

## prints {"mode":"beautify"}: code

```
.foo {
  list-style-type: -moz-hangul-consonant;
}

```

## prints {"mode":"minify"}: code

```
.foo{list-style-type:-moz-hangul-consonant}
```

## prints {"mode":"copy"}: code

```
.foo { list-style-type: -moz-hangul-consonant; }
```
