## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,59|13,58] right-parenthesis[59,60] semicolon[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,60] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,60] name="url" name[8,11]
      value: String[12,59] value="data:text/css,/* %%32%41/ .x{color:red} /* */" value[13,58]
```

## prints {"mode":"beautify"}: code

```
@import url("data:text/css,/* %%32%41/ .x{color:red} /* */");

```

## prints {"mode":"minify"}: code

```
@import url("data:text/css,/* %%32A/ .x{color:red} /* */");
```

## prints {"mode":"copy"}: code

```
@import url("data:text/css,/* %%32%41/ .x{color:red} /* */");
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
@import url("data:text/css,/* %%32A/ .x{color:red} /* */");
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css:"/* %2A/ .x{color:red} /* */"
```

## prints {"mode":"minify","renderEmbeddedSource":"empty"}: code

```
@import url(data:text/css,);
```
