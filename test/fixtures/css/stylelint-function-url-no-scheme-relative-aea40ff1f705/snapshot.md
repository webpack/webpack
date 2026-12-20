## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] warning[23,24]:unexpected-character-in-url bad-url[16,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="background" name[4,14] value[16,33]
      value[0]: BadUrl[16,32] value="url(var(--image)"
      value[1]: RightParenthesis[32,33] value=")"
```

## parses: errors

```
warning[23,24]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(var(--image));
}

```

## prints {"mode":"minify"}: code

```
a{background:url(var(--image))}
```

## prints {"mode":"copy"}: code

```
a { background: url(var(--image)); }
```
