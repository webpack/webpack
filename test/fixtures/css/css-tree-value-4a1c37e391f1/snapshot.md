## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[9,10]:unexpected-character-in-url bad-url[4,12] delim[12,13] ident[13,16] right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value[0]: BadUrl[4,12] value="url(a(1)"
      value[1]: Delim[12,13] value="."
      value[2]: Ident[13,16] value="png"
      value[3]: RightParenthesis[16,17] value=")"
```

## parses: errors

```
warning[9,10]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(a(1).png);
}

```

## prints {"mode":"minify"}: code

```
a{p:url(a(1).png)}
```

## prints {"mode":"copy"}: code

```
a{p:url(a(1).png)}
```
