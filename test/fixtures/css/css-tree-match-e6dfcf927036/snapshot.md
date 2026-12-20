## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Number[8,9] value=1 integer value[8,9]
      value[3]: Whitespace[9,10] value=" "
      value[4]: Number[10,11] value=2 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo 1 2;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo 1 2}
```

## prints {"mode":"copy"}: code

```
a{p:foo 1 2}
```
