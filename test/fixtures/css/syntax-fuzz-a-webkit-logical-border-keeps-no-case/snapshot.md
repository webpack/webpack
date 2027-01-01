## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,21] colon[21,22] ident[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[0,23]
    declarations: Declaration[1,23] name="-webkit-border-after" name[1,21] value[22,23]
      value: Ident[22,23] value="D"
```

## prints {"mode":"beautify"}: code

```
 {
  -webkit-border-after: d;
}

```

## prints {"mode":"minify"}: code

```
{-webkit-border-after:d}
```

## prints {"mode":"copy"}: code

```
{-webkit-border-after:D
```
