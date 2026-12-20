## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] dimension[14,17|14,16|16,17]number semicolon[17,18] ident[18,32] colon[32,33] ident[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="transition" name[2,12] value[13,17]
      value[0]: Ident[13,14] value="a"
      value[1]: Dimension[14,17] name="s" value=0.2 name[16,17] value[14,16]
    declarations[1]: Declaration[18,34] name="transition-foo" name[18,32] value[33,34]
      value: Ident[33,34] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a 0.2s;
  transition-foo: b;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a.2s;transition-foo:b}
```

## prints {"mode":"copy"}: code

```
a{transition:a.2s;transition-foo:b}
```
