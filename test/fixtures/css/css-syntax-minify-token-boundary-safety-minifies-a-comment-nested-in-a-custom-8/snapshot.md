## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] whitespace[10,11] comment[11,16|13,14|11,13]/* whitespace[16,17] ident[17,18] whitespace[18,19] right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="--x" name[2,5] value[6,20]
      value: Function[6,20] name="foo" name[6,9]
        value[0]: Whitespace[10,11] value=" "
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,18] value="a"
        value[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo( /*c*/ a );
}
```

## prints {"mode":"minify"}: code

```
a{--x:foo(a)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo( /*c*/ a )}
```
