## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,27] name="border-inline-start" name[3,22] value[23,27]
      value: Ident[23,27] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  border-inline-start: none;
}

```

## prints {"mode":"minify"}: code

```
.a{border-inline-start:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{border-inline-start:none}
```

## prints {"mode":"copy"}: code

```
.a{border-inline-start:none}
```
