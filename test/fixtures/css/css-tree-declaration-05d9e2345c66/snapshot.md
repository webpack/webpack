## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] ident[12,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="property" name[2,10] value[11,14]
      value[0]: Delim[11,12] value="!"
      value[1]: Ident[12,14] value="ie"
```

## prints {"mode":"beautify"}: code

```
a {
  property: !ie;
}

```

## prints {"mode":"minify"}: code

```
a{property:!ie}
```

## prints {"mode":"copy"}: code

```
a{property:!ie}
```
