## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="order" name[2,7] value[8,10]
      value: Number[8,10] value=-1 integer value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  order: -1;
}

```

## prints {"mode":"minify"}: code

```
a{order:-1}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.3"]}}: code

```
a{order:-1}
```

## prints {"mode":"copy"}: code

```
a{order:-1}
```
