## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] right-parenthesis[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: SimpleBlock[4,12] value="("
        value[0]: Ident[5,6] value="a"
        value[1]: Comma[6,7] value=","
        value[2]: Whitespace[7,8] value=" "
        value[3]: Ident[8,9] value="a"
        value[4]: Comma[9,10] value=","
        value[5]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  p: (a, a,);
}

```

## prints {"mode":"minify"}: code

```
a{p:(a,a,)}
```

## prints {"mode":"copy"}: code

```
a{p:(a, a, )}
```
