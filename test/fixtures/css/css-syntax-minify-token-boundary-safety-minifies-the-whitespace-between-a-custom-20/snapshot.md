## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] whitespace[10,12] comment[12,18|14,16|12,14]/* whitespace[18,20] ident[20,21] right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--x" name[2,5] value[6,22]
      value: Function[6,22] name="foo" name[6,9]
        value[0]: Whitespace[10,12] value="  "
        value[1]: Whitespace[18,20] value="  "
        value[2]: Ident[20,21] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(  /*!k*/  a);
}
```

## prints {"mode":"minify"}: code

```
a{--x:foo(/*!k*/ a)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(  /*!k*/  a)}
```
