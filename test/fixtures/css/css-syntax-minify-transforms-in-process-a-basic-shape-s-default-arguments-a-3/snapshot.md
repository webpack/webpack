## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] function[16,23|16,22] ident[23,35] right-parenthesis[35,36] whitespace[36,37] ident[37,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="shape-outside" name[2,15] value[16,47]
      value[0]: Function[16,36] name="circle" name[16,22]
        value: Ident[23,35] value="closest-side"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Ident[37,47] value="border-box"
```

## prints {"mode":"beautify"}: code

```
a {
  shape-outside: circle(closest-side) border-box;
}

```

## prints {"mode":"minify"}: code

```
a{shape-outside:circle()border-box}
```

## prints {"mode":"copy"}: code

```
a{shape-outside:circle(closest-side) border-box}
```
