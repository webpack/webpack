## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] warning[12,13]:newline-in-string bad-string[8,12|9,12] whitespace[12,13] delim[13,14] ident[14,17] error[19,19]:eof-in-string string[17,19|18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: BadString[8,12] value="'foo" value[9,12]
    prelude[2]: Whitespace[12,13] value="\n"
    prelude[3]: Delim[13,14] value="."
    prelude[4]: Ident[14,17] value="css"
    prelude[5]: String[17,19] value=";" value[18,19]
```

## parses: errors

```
warning[12,13]:newline-in-string error[19,19]:eof-in-string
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
@import 'foo
.css';
```
