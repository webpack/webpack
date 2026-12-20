## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,14|4,13] comment[14,22|16,20|14,16]/* ident[22,23] comment[23,31|25,29|23,25]/* right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="p" name[2,3] value[4,32]
      value: Function[4,32] name="test-test" name[4,13]
        value: Ident[22,23] value="n"
```

## prints {"mode":"beautify"}: code

```
a {
  p: test-test(/*test*/ n /*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:test-test(n)}
```

## prints {"mode":"copy"}: code

```
a{p:test-test(/*test*/n/*test*/)}
```
