## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] function[10,14|10,13] ident[14,15] comment[15,20|17,18|15,17]/* ident[20,21] right-parenthesis[21,22] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="--x" name[2,5] value[6,23]
      value: Function[6,23] name="foo" name[6,9]
        value: Function[10,22] name="bar" name[10,13]
          value[0]: Ident[14,15] value="a"
          value[1]: Ident[20,21] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(bar(a /*c*/ b));
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(bar(a b))}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(bar(a/*c*/b))}
```
