## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,31|21,30] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="background" name[4,14] value[16,32]
      value: Function[16,32] name="url" name[16,19]
        value: String[20,31] value="foo)bogus" value[21,30]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("foo)bogus");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(foo\)bogus)}
```

## prints {"mode":"copy"}: code

```
a { background: url("foo)bogus"); }
```
