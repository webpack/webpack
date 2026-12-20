## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="order" name[2,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  order: 1;
}

```

## prints {"mode":"minify"}: code

```
a{order:1}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.3"]}}: code

```
a{-webkit-box-ordinal-group:2;order:1}
```

## prints {"mode":"copy"}: code

```
a{order:1}
```
