## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] ident[10,11] comment[11,17|13,15|11,13]/* right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--x" name[2,5] value[6,18]
      value: Function[6,18] name="foo" name[6,9]
        value: Ident[10,11] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(a /*!k*/);
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(a/*!k*/)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(a/*!k*/)}
```
