## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,6] colon[6,7] whitespace[7,8] ident[8,12] delim[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,14] name="foo" name[3,6] value[8,13]
      value[0]: Ident[8,12] value="boom"
      value[1]: Delim[12,13] value="!"
```

## prints {"mode":"beautify"}: code

```
a {
  foo: boom!;
}

```

## prints {"mode":"minify"}: code

```
a{foo:boom!}
```

## prints {"mode":"copy"}: code

```
a{ foo: boom! }
```
