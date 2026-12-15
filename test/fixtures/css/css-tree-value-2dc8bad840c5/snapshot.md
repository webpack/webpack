## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] whitespace[9,11] ident[11,12] whitespace[12,14] right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value: Function[4,15] name="test" name[4,8]
        value[0]: Whitespace[9,11] value="  "
        value[1]: Ident[11,12] value="n"
        value[2]: Whitespace[12,14] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(n);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(n)}
```

## prints {"mode":"copy"}: code

```
a{p:test(  n  )}
```
