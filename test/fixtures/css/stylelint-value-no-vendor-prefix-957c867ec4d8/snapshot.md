## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,16] colon[16,17] whitespace[17,18] ident[18,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[5,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,34] name="max-width" name[7,16] value[18,34]
      value: Ident[18,34] value="-moz-max-content"
```

## prints {"mode":"beautify"}: code

```
.foo {
  max-width: -moz-max-content;
}

```

## prints {"mode":"minify"}: code

```
.foo{max-width:-moz-max-content}
```

## prints {"mode":"copy"}: code

```
.foo { max-width: -moz-max-content; }
```
