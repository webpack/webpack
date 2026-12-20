## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] ident[10,11] comment[11,17|13,15|11,13]/* ident[17,18] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--x" name[2,5] value[6,19]
      value: Function[6,19] name="foo" name[6,9]
        value[0]: Ident[10,11] value="a"
        value[1]: Ident[17,18] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(a /*!k*/ b);
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(a/*!k*/b)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(a/*!k*/b)}
```
