## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,11] delim[11,12] whitespace[12,13] semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="foo" name[2,5] value[7,12]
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
a{foo: boom! ; }
```
