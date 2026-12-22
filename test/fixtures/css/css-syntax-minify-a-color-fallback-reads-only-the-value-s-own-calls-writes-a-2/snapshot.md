## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] bad-url[14,36] whitespace[36,37] string[37,40|38,39] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,41] name="background" name[3,13] value[14,41]
      value[0]: BadUrl[14,36] value="url( x oklch(.5 .1 20)"
      value[1]: Whitespace[36,37] value=" "
      value[2]: String[37,40] value="a" value[38,39]
      value[3]: RightParenthesis[40,41] value=")"
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url( x oklch(.5 .1 20) "a");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url( x oklch(.5 .1 20)"a")}
```

## prints {"mode":"copy"}: code

```
.a{background:url( x oklch(.5 .1 20) "a")}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url( x oklch(.5 .1 20) "a")}
```
