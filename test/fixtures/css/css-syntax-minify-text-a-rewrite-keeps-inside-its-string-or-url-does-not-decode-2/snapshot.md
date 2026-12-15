## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,63|19,62] right-parenthesis[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,64] name="background" name[3,13] value[14,64]
      value: Function[14,64] name="url" name[14,17]
        value: String[18,63] value="data:text/css,/* %2%41/ .x{color:red} /* */" value[19,62]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:text/css,/* %2%41/ .x{color:red} /* */");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url("data:text/css,/* %2%41/ .x{color:red} /* */")}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:text/css,/* %2%41/ .x{color:red} /* */")}
```
