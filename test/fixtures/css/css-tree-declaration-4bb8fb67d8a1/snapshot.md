## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] whitespace[10,11] colon[11,12] whitespace[12,13] ident[13,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="property" name[2,10] value[13,18]
      value: Ident[13,18] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  property: value;
}

```

## prints {"mode":"minify"}: code

```
a{property:value}
```

## prints {"mode":"copy"}: code

```
a{property : value}
```
