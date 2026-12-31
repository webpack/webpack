## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] ident[7,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="media" name[1,6]
    prelude: SimpleBlock[6,10] value="("
      value: Ident[7,10] value="=a"
```

## prints {"mode":"beautify"}: code

```
@media (\=a);

```

## prints {"mode":"minify"}: code

```
@media (\=a);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
@media (\=a);
```

## prints {"mode":"copy"}: code

```
@media(\=a
```
