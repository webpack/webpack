## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,29|21,28] right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="background" name[4,14] value[16,30]
      value: Function[16,30] name="uRl" name[16,19]
        value: String[20,29] value="foo.css" value[21,28]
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
a { background: uRl("foo.css"); }
```
