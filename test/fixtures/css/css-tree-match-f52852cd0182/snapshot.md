## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: SimpleBlock[4,10] value="("
        value[0]: Ident[5,6] value="a"
        value[1]: Comma[6,7] value=","
        value[2]: Whitespace[7,8] value=" "
        value[3]: Ident[8,9] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  p: (a, a);
}

```

## prints {"mode":"minify"}: code

```
a{p:(a,a)}
```

## prints {"mode":"copy"}: code

```
a{p:(a, a)}
```
