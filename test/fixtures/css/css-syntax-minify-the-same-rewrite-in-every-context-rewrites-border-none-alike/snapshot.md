## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] ident[10,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,14] name="border" name[3,9] value[10,14]
      value: Ident[10,14] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  border: none;
}

```

## prints {"mode":"minify"}: code

```
.a{border:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{border:none}
```

## prints {"mode":"copy"}: code

```
.a{border:none}
```
