## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[9,10]:invalid-escape bad-url[4,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="b" name[2,3] value[4,13]
      value: BadUrl[4,13] value="url(x\ny)"
```

## parses: errors

```
warning[9,10]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(x\
y);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(x\
y)}
```

## prints {"mode":"copy"}: code

```
a{b:url(x\
y)}
```
