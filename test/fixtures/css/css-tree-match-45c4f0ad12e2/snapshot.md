## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] comma[7,8] whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,8]
      value[0]: Ident[4,7] value="foo"
      value[1]: Comma[7,8] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo,;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo,}
```

## prints {"mode":"copy"}: code

```
a{p:foo, }
```
