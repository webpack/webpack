## tokenizes: tokens

```
at-keyword[0,7|1,7] delim[7,8] delim[8,9] delim[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="mediaa" name[1,7]
    prelude[0]: Delim[7,8] value="+"
    prelude[1]: Delim[8,9] value="*"
    prelude[2]: Delim[9,10] value="/"
```

## prints {"mode":"beautify"}: code

```
@mediaa +*/;

```

## prints {"mode":"minify"}: code

```
@mediaa+*/;
```

## prints {"mode":"copy"}: code

```
@mediaa+*/
```
