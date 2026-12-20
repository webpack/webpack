## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] warning[28,29]:unexpected-character-in-url bad-url[16,34] delim[34,35] ident[35,39] right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="background" name[4,14] value[16,40]
      value[0]: BadUrl[16,34] value="url(http://$(host)"
      value[1]: Delim[34,35] value="/"
      value[2]: Ident[35,39] value="path"
      value[3]: RightParenthesis[39,40] value=")"
```

## parses: errors

```
warning[28,29]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(http://$(host)/path);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://$(host)/path)}
```

## prints {"mode":"copy"}: code

```
a { background: url(http://$(host)/path); }
```
