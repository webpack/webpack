## tokenizes: tokens

```
at-keyword[0,27|1,27] whitespace[27,28] function[28,39|28,38] right-parenthesis[39,40] comma[40,41] function[41,43|41,42] string[43,59|44,58] right-parenthesis[59,60] left-curly-bracket[60,61] delim[61,62] ident[62,63] left-curly-bracket[63,64] ident[64,69] colon[69,70] ident[70,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="document" name[1,27] block[60,75]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Function[28,40] name="url-prefix" name[28,38]
    prelude[2]: Comma[40,41] value=","
    prelude[3]: Function[41,60] name="x" name[41,42]
      value: String[43,59] value="}.x{color:red}" value[44,58]
    rules: QualifiedRule[61,74] block[63,74]
      prelude[0]: Delim[61,62] value="."
      prelude[1]: Ident[62,63] value="q"
      declarations: Declaration[64,73] name="color" name[64,69] value[70,73]
        value: Ident[70,73] value="red"
```

## prints {"mode":"beautify"}: code

```
@d\00006f\000063\000075ment url-prefix(), x("}.x{color:red}") {
  .q {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@document url-prefix(),x("}.x{color:red}"){.q{color:red}}
```

## prints {"mode":"copy"}: code

```
@d\00006f\000063\000075ment url-prefix(),x("}.x{color:red}"){.q{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 50"]}}: code

```
@-moz-document url-prefix(),x("}.x{color:red}"){.q{color:red}}@document url-prefix(),x("}.x{color:red}"){.q{color:red}}
```
