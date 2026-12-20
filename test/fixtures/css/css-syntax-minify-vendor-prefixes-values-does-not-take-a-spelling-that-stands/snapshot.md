## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Ident[8,19] value="fit-content"
```

## prints {"mode":"beautify"}: code

```
a {
  width: fit-content;
}

```

## prints {"mode":"minify"}: code

```
a{width:fit-content}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{width:-webkit-fit-content;width:fit-content}
```

## prints {"mode":"copy"}: code

```
a{width:fit-content}
```
