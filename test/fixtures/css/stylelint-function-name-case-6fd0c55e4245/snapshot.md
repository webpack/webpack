## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,31|11,30] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="other-some-function" name[11,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: other-some-function();
}

```

## prints {"mode":"minify"}: code

```
a{color:other-some-function()}
```

## prints {"mode":"copy"}: code

```
a { color: other-some-function(); }
```
