## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] comma[5,6] whitespace[6,7] ident[7,8] comma[8,9] whitespace[9,10] ident[10,11] right-parenthesis[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: SimpleBlock[4,12] value="("
        value[0]: Comma[5,6] value=","
        value[1]: Whitespace[6,7] value=" "
        value[2]: Ident[7,8] value="b"
        value[3]: Comma[8,9] value=","
        value[4]: Whitespace[9,10] value=" "
        value[5]: Ident[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  p: (, b, b);
}

```

## prints {"mode":"minify"}: code

```
a{p:(,b,b)}
```

## prints {"mode":"copy"}: code

```
a{p:(, b, b)}
```
