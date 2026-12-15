## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] ident[9,10] comma[10,11] ident[11,12] right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="test" name[4,8]
        value[0]: Ident[9,10] value="x"
        value[1]: Comma[10,11] value=","
        value[2]: Ident[11,12] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(x, y);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(x,y)}
```

## prints {"mode":"copy"}: code

```
a{p:test(x,y)}
```
