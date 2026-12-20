## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] ident[10,11] comment[11,16|13,14|11,13]/* ident[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: Function[6,17] name="foo" name[6,9]
        value[0]: Ident[10,11] value="a"
        value[1]: Ident[16,17] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(a /*c*/ b);
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(a b
```

## prints {"mode":"copy"}: code

```
a{--x:foo(a/*c*/b
```
