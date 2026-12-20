## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="text-wrap" name[4,13] value[15,18]
      value: Ident[15,18] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  text-wrap: foo;
}

```

## prints {"mode":"minify"}: code

```
a{text-wrap:foo}
```

## prints {"mode":"copy"}: code

```
a { text-wrap: foo; }
```
