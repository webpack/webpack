## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] bad-url[16,50] right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="background" name[4,14] value[16,51]
      value[0]: BadUrl[16,50] value="url(foo.svg crossorigin(anonymous)"
      value[1]: RightParenthesis[50,51] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(foo.svg crossorigin(anonymous));
}

```

## prints {"mode":"minify"}: code

```
a{background:url(foo.svg crossorigin(anonymous))}
```

## prints {"mode":"copy"}: code

```
a { background: url(foo.svg crossorigin(anonymous)); }
```
