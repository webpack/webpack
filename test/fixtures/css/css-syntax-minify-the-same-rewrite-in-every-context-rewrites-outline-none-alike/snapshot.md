## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,15] name="outline" name[3,10] value[11,15]
      value: Ident[11,15] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  outline: none;
}

```

## prints {"mode":"minify"}: code

```
.a{outline:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{outline:none}
```

## prints {"mode":"copy"}: code

```
.a{outline:none}
```
