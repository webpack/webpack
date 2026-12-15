## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] comma[7,8] whitespace[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,7] value="a"
      value[3]: Comma[7,8] value=","
      value[4]: Whitespace[8,9] value=" "
      value[5]: Ident[9,10] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  p:
    a a,
    b;
}

```

## prints {"mode":"minify"}: code

```
a{p:a a,b}
```

## prints {"mode":"copy"}: code

```
a{p:a a, b}
```
