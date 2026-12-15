## tokenizes: tokens

```
ident[0,2] comma[2,3] ident[3,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Ident[3,5] value="s1"
    declarations: Declaration[6,9] name="p" name[6,7] value[8,9]
      value: Ident[8,9] value="v"
```

## prints {"mode":"beautify"}: code

```
s0,
s1 {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
s0,s1{p:v}
```

## prints {"mode":"copy"}: code

```
s0,s1{p:v}
```
