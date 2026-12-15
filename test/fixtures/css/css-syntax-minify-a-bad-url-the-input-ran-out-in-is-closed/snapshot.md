## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] string[14,31|15,30] right-curly-bracket[31,32] warning[37,38]:unexpected-character-in-url bad-url[32,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,32] block[5,32]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="q"
      declarations: Declaration[6,31] name="content" name[6,13] value[14,31]
        value: String[14,31] value=")}.x{color:red}" value[15,30]
```

## parses: errors

```
warning[37,38]:unexpected-character-in-url error[38,38]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
.p {
  .q {
    content: ")}.x{color:red}";
  }
  url(x");
}

```

## prints {"mode":"minify"}: code

```
.p{.q{content:")}.x{color:red}"}url(x")}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.p{url(x")}.p .q{content:")}.x{color:red}"}
```

## prints {"mode":"copy"}: code

```
.p{.q{content:")}.x{color:red}"}url(x"
```
