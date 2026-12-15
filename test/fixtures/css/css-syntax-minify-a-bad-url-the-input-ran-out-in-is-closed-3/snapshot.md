## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] warning[10,11]:unexpected-character-in-url bad-url[5,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,11] name="b" name[3,4] value[5,11]
      value: BadUrl[5,11] value="url(x\""
```

## parses: errors

```
warning[10,11]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
.a {
  b: url(x");
}

```

## prints {"mode":"minify"}: code

```
.a{b:url(x")}
```

## prints {"mode":"copy"}: code

```
.a{b:url(x"
```
