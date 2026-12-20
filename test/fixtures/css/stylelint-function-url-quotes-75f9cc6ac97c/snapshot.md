## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,34|21,33] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="background" name[4,14] value[16,35]
      value: Function[16,35] name="url" name[16,19]
        value: String[20,34] value="foo(bar).png" value[21,33]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("foo(bar).png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("foo(bar).png")}
```

## prints {"mode":"copy"}: code

```
a { background: url("foo(bar).png"); }
```
