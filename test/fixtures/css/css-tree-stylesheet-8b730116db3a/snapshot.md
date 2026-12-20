## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,9] colon[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Ident[0,1] value="s"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,13] name="p" name[8,9] value[11,12]
      value: Ident[11,12] value="v"
```

## prints {"mode":"beautify"}: code

```
s {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
s{p:v}
```

## prints {"mode":"copy"}: code

```
s {
    p: v
}
```
