## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="overflow" name[2,10] value[11,17]
      value: Ident[11,17] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{overflow:hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden}
```
