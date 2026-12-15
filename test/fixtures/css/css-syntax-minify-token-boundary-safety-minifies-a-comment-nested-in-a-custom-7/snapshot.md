## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] dimension[10,13|10,11|11,13]integer comment[13,18|15,16|13,15]/* dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] comment[22,27|24,25|22,24]/* function[27,31|27,30] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="--x" name[2,5] value[6,32]
      value[0]: Function[6,22] name="foo" name[6,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
      value[1]: Function[27,32] name="bar" name[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo(1px /*c*/ 2px)/*c*/bar();
}

```

## prints {"mode":"minify"}: code

```
a{--x:foo(1px 2px)bar()}
```

## prints {"mode":"copy"}: code

```
a{--x:foo(1px/*c*/2px)/*c*/bar()}
```
