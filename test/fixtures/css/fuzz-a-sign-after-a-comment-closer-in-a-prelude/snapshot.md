## tokenizes: tokens

```
at-keyword[0,8|1,8] delim[8,9] delim[9,10] delim[10,11] string[11,14|12,13] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="importa" name[1,8]
    prelude[0]: Delim[8,9] value="*"
    prelude[1]: Delim[9,10] value="/"
    prelude[2]: Delim[10,11] value="-"
    prelude[3]: String[11,14] value="x" value[12,13]
```

## prints {"mode":"beautify"}: code

```
@importa */-"x";

```

## prints {"mode":"minify"}: code

```
@importa*/-"x";
```

## prints {"mode":"copy"}: code

```
@importa*/-"x"
```
