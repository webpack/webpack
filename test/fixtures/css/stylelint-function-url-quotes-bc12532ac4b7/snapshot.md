## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] whitespace[20,21] string[21,30|22,29] whitespace[30,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="background" name[4,14] value[16,32]
      value: Function[16,32] name="url" name[16,19]
        value[0]: Whitespace[20,21] value=" "
        value[1]: String[21,30] value="foo.css" value[22,29]
        value[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("foo.css");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(foo.css)}
```

## prints {"mode":"copy"}: code

```
a { background: url( 'foo.css' ); }
```
