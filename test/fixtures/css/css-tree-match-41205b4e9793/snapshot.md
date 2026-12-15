## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] ident[11,12] right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: SimpleBlock[4,13] value="("
        value[0]: Ident[5,6] value="a"
        value[1]: Comma[6,7] value=","
        value[2]: Whitespace[7,8] value=" "
        value[3]: Ident[8,9] value="a"
        value[4]: Comma[9,10] value=","
        value[5]: Whitespace[10,11] value=" "
        value[6]: Ident[11,12] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  p: (a, a, b);
}

```

## prints {"mode":"minify"}: code

```
a{p:(a,a,b)}
```

## prints {"mode":"copy"}: code

```
a{p:(a, a, b)}
```
