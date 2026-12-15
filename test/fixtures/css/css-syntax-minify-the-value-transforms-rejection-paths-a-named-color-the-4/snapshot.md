## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Ident[8,28] value="lightgoldenrodyellow"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lightgoldenrodyellow;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fafad2}
```

## prints {"mode":"copy"}: code

```
a{color:lightgoldenrodyellow}
```
