## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="--x" name[2,5]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: ;
}
```

## prints {"mode":"minify"}: code

```
a{--x:}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:}
```

## prints {"mode":"copy"}: code

```
a{--x:}
```
