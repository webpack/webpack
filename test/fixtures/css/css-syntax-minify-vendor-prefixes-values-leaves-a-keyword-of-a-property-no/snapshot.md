## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="float" name[2,7] value[8,12]
      value: Ident[8,12] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  float: left;
}

```

## prints {"mode":"minify"}: code

```
a{float:left}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{float:left}
```

## prints {"mode":"copy"}: code

```
a{float:left}
```
