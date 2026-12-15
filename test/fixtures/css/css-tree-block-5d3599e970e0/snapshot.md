## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,6] whitespace[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  foo;
}

```

## prints {"mode":"minify"}: code

```
a{foo}
```

## prints {"mode":"copy"}: code

```
a{ foo }
```
