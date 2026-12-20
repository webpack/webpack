## tokenizes: tokens

```
ident[0,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] ident[9,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[6,16]
    prelude: Ident[0,6] value="yellow"
    declarations: Declaration[7,15] name="p" name[7,8] value[9,15]
      value: Ident[9,15] value="yellow"
```

## prints {"mode":"beautify"}: code

```
yellow {
  p: yellow;
}

```

## prints {"mode":"minify"}: code

```
yellow{p:yellow}
```

## prints {"mode":"copy"}: code

```
yellow{p:yellow}
```
