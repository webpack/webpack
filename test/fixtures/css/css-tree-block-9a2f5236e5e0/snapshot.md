## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] whitespace[7,8] ident[8,12] delim[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="bada" name[2,6] value[8,13]
      value[0]: Ident[8,12] value="boom"
      value[1]: Delim[12,13] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  bada: boom?;
}

```

## prints {"mode":"minify"}: code

```
a{bada:boom?}
```

## prints {"mode":"copy"}: code

```
a{bada: boom? }
```
