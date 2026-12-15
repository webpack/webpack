## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] warning[12,13]:newline-in-string bad-string[8,12|9,12] whitespace[12,14] delim[14,15] ident[15,18] error[20,20]:eof-in-string string[18,20|19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: BadString[8,12] value="'foo" value[9,12]
    prelude[2]: Whitespace[12,14] value="\r\n"
    prelude[3]: Delim[14,15] value="."
    prelude[4]: Ident[15,18] value="css"
    prelude[5]: String[18,20] value=";" value[19,20]
```

## parses: errors

```
warning[12,13]:newline-in-string error[20,20]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
@import 'foo

  .css";";

```

## prints {"mode":"minify"}: code

```
@import 'foo
 .css";";
```

## prints {"mode":"copy"}: code

```
"@import 'foo\r\n.css';"
```
