## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,15] colon[15,16] ident[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,20] name="border-block" name[3,15] value[16,20]
      value: Ident[16,20] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  border-block: none;
}

```

## prints {"mode":"minify"}: code

```
.a{border-block:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{border-block:none}
```

## prints {"mode":"copy"}: code

```
.a{border-block:none}
```
