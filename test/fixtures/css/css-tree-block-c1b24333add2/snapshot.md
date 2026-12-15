## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,11] delim[11,12] semicolon[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="foo" name[2,5] value[7,12]
      value[0]: Ident[7,11] value="boom"
      value[1]: Delim[11,12] value="!"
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
a{foo: boom!;}
```
