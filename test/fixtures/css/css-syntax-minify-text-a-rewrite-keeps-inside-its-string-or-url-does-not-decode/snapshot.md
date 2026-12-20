## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,65|19,64] right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,66] name="background" name[3,13] value[14,66]
      value: Function[14,66] name="url" name[14,17]
        value: String[18,65] value="data:text/css,/* %%32%41/ .x{color:red} /* */" value[19,64]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:text/css,/* %%32%41/ .x{color:red} /* */");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url("data:text/css,/* %%32A/ .x{color:red} /* */")}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:text/css,/* %%32%41/ .x{color:red} /* */")}
```
