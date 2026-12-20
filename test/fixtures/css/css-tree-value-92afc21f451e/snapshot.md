## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] whitespace[8,9] number[9,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="foo" name[4,7]
        value[0]: Whitespace[8,9] value=" "
        value[1]: Number[9,12] value=123 integer value[9,12]
        value[2]: RightCurlyBracket[12,13] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo(123});
}

```

## prints {"mode":"minify"}: code

```
a{p:foo(123})}
```

## prints {"mode":"copy"}: code

```
a{p:foo( 123}
```
