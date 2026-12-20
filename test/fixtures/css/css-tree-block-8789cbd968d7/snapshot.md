## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,6] colon[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,10] name="foo" name[3,6] value[8,9]
      value: Delim[8,9] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  foo: ?;
}

```

## prints {"mode":"minify"}: code

```
a{foo:?}
```

## prints {"mode":"copy"}: code

```
a{ foo: ? }
```
