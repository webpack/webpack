## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] left-square-bracket[9,10] ident[10,13] delim[13,14] error[19,19]:eof-in-string string[14,19|15,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="unknown" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: SimpleBlock[9,19] value="["
      value[0]: Ident[10,13] value="foo"
      value[1]: Delim[13,14] value="="
      value[2]: String[14,19] value="bar" value[15,19]
```

## parses: errors

```
error[19,19]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
@unknown [foo= "bar"];

```

## prints {"mode":"copy"}: code

```
@unknown [foo="bar\
```

## prints {"mode":"minify"}: code

```
@unknown [foo="bar"];
```
