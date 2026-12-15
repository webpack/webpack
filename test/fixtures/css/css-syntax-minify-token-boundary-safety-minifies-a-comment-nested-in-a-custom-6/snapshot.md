## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] comment[10,15|12,13|10,12]/* ident[15,16] comment[16,21|18,19|16,18]/* right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--x" name[2,5] value[6,22]
      value: Function[6,22] name="foo" name[6,9]
        value: Ident[15,16] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(/*c*/ a /*c*/);
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(a)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(/*c*/a/*c*/)}
```
