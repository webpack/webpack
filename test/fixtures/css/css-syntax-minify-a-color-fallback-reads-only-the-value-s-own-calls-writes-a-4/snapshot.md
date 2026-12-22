## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] warning[23,24]:unexpected-character-in-url bad-url[14,30] delim[30,31] ident[31,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,35] name="background" name[3,13] value[14,35]
      value[0]: BadUrl[14,30] value="url(oklch(1 0 0)"
      value[1]: Delim[30,31] value="."
      value[2]: Ident[31,34] value="png"
      value[3]: RightParenthesis[34,35] value=")"
```

## parses: errors

```
warning[23,24]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(oklch(1 0 0).png);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(oklch(1 0 0).png)}
```

## prints {"mode":"copy"}: code

```
.a{background:url(oklch(1 0 0).png)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url(oklch(1 0 0) .png)}
```
