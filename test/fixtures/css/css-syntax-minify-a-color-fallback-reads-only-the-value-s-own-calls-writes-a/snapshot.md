## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] bad-url[14,35] whitespace[35,36] string[36,51|37,50] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,52] name="background" name[3,13] value[14,52]
      value[0]: BadUrl[14,35] value="url(x oklch(.5 .1 20)"
      value[1]: Whitespace[35,36] value=" "
      value[2]: String[36,51] value=".x{color:red}" value[37,50]
      value[3]: RightParenthesis[51,52] value=")"
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(x oklch(.5 .1 20) ".x{color:red}");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(x oklch(.5 .1 20)".x{color:red}")}
```

## prints {"mode":"copy"}: code

```
.a{background:url(x oklch(.5 .1 20) ".x{color:red}")}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url(x oklch(.5 .1 20) ".x{color:red}")}
```
