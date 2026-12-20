## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] delim[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="property" name[2,10] value[11,15]
      value[0]: Delim[11,12] value="!"
      value[1]: Ident[12,15] value="IE7"
```

## prints {"mode":"beautify"}: code

```
a {
  property: !IE7;
}

```

## prints {"mode":"minify"}: code

```
a{property:!IE7}
```

## prints {"mode":"copy"}: code

```
a{property:!IE7}
```
