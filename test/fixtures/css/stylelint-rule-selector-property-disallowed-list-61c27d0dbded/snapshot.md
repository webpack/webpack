## tokenizes: tokens

```
ident[0,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[9,24]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Delim[4,5] value="."
    prelude[2]: Ident[5,8] value="foo"
    prelude[3]: Whitespace[8,9] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
html.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
html.foo{color:red}
```

## prints {"mode":"copy"}: code

```
html.foo { color: red; }
```
