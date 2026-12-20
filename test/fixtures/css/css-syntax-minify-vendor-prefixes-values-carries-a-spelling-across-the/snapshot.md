## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="height" name[2,8] value[9,20]
      value: Ident[9,20] value="max-content"
```

## prints {"mode":"beautify"}: code

```
a {
  height: max-content;
}

```

## prints {"mode":"minify"}: code

```
a{height:max-content}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{height:-webkit-max-content;height:max-content}
```

## prints {"mode":"copy"}: code

```
a{height:max-content}
```
