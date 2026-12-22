## tokenizes: tokens

```
at-keyword[0,7|1,7] delim[7,8] ident[8,10] delim[10,11] function[11,15|11,14] ident[15,18] right-parenthesis[18,19] semicolon[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,19] name="mediaa" name[1,7]
    prelude[0]: Delim[7,8] value=">"
    prelude[1]: Ident[8,10] value="/"
    prelude[2]: Delim[10,11] value="*"
    prelude[3]: Function[11,19] name="var" name[11,14]
      value: Ident[15,18] value="--x"
```

## prints {"mode":"beautify"}: code

```
@mediaa >\/*var(--x);

```

## prints {"mode":"minify"}: code

```
@mediaa>\/*var(--x);
```

## prints {"mode":"copy"}: code

```
@mediaa>\/*var(--x);
```
