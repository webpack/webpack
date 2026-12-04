## tokenizes: tokens

```
regexp[0,33|1,31|32,33]=/\$\^\*\+\?\.\(\)\[\]\{\}\|\\\//u ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: Literal[0,33] raw="/\\$\\^\\*\\+\\?\\.\\(\\)\\[\\]\\{\\}\\|\\\\\\//u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\$\^\*\+\?\.\(\)\[\]\{\}\|\\\//u;
```
