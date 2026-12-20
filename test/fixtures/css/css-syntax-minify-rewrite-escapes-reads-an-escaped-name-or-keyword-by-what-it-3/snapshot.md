## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="color" name[2,7] value[8,17]
      value: Ident[8,17] value="yellow"
```

## prints {"mode":"beautify"}: code

```
a {
  color: yel\6c ow;
}

```

## prints {"mode":"minify"}: code

```
a{color:#ff0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{color:#ff0}
```

## prints {"mode":"copy"}: code

```
a{color:yel\6c ow}
```
