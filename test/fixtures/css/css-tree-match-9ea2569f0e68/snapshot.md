## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="a"
      value[4]: Whitespace[8,9] value=" "
      value[5]: Ident[9,10] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  p:
    a,
    a a;
}

```

## prints {"mode":"minify"}: code

```
a{p:a,a a}
```

## prints {"mode":"copy"}: code

```
a{p:a, a a}
```
