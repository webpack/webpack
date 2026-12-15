## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] whitespace[10,13] colon[13,14] whitespace[14,17] ident[17,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="property" name[2,10] value[17,22]
      value: Ident[17,22] value="value"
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
a{property   :   value}
```
