## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] warning[12,13]:unexpected-character-in-url bad-url[8,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: BadUrl[8,14] value="url((}"
```

## parses: errors

```
warning[12,13]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo url((});
}

```

## prints {"mode":"minify"}: code

```
a{p:foo url((})}
```

## prints {"mode":"copy"}: code

```
a{p:foo url((}
```
