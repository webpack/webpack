## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] ident[10,11] whitespace[11,13] comment[13,19|15,17|13,15]/* right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="--x" name[2,5] value[6,20]
      value: Function[6,20] name="foo" name[6,9]
        value[0]: Ident[10,11] value="a"
        value[1]: Whitespace[11,13] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(a  /*!k*/);
}
```

## prints {"mode":"minify"}: code

```
a{--x:foo(a /*!k*/)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(a  /*!k*/)}
```
