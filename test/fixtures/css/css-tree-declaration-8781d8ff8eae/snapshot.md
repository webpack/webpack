## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] delim[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="foo" name[2,5] value[7,8]
      value: Delim[7,8] value="~"
```

## prints {"mode":"beautify"}: code

```
a {
  foo: ~;
}

```

## prints {"mode":"minify"}: code

```
a{foo:~}
```

## prints {"mode":"copy"}: code

```
a{foo: ~}
```
