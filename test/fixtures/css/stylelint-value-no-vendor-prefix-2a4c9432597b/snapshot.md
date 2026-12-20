## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,18] colon[18,19] whitespace[19,20] ident[20,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[5,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,31] name="white-space" name[7,18] value[20,31]
      value: Ident[20,31] value="-o-pre-wrap"
```

## prints {"mode":"beautify"}: code

```
.foo {
  white-space: -o-pre-wrap;
}

```

## prints {"mode":"minify"}: code

```
.foo{white-space:-o-pre-wrap}
```

## prints {"mode":"copy"}: code

```
.foo { white-space: -o-pre-wrap; }
```
