## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] colon[4,5] ident[5,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--" name[2,4] value[5,10]
      value: Ident[5,10] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --: value;
}

```

## prints {"mode":"minify"}: code

```
a{--:value}
```

## prints {"mode":"copy"}: code

```
a{--:value}
```
