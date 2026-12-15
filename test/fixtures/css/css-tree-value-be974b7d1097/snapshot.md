## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,14|4,13] whitespace[14,16] ident[16,17] whitespace[17,19] right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value: Function[4,20] name="test-test" name[4,13]
        value[0]: Whitespace[14,16] value="  "
        value[1]: Ident[16,17] value="n"
        value[2]: Whitespace[17,19] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: test-test(n);
}

```

## prints {"mode":"minify"}: code

```
a{p:test-test(n)}
```

## prints {"mode":"copy"}: code

```
a{p:test-test(  n  )}
```
