## tokenizes: tokens

```
at-keyword[0,5|1,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="test" name[1,5] block[5,10]
    declarations: Declaration[6,9] name="p" name[6,7] value[8,9]
      value: Ident[8,9] value="v"
```

## prints {"mode":"beautify"}: code

```
@test {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
@test{p:v}
```

## prints {"mode":"copy"}: code

```
@test{p:v}
```
