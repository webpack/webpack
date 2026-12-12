## tokenizes: tokens

```
regexp[0,16|1,12|13,16]=/[/]\/\u0aBc/mgi ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/[/]\\/\\u0aBc/mgi"
```

## prints {"mode":"beautify"}: code

```
/[/]\/\u0aBc/gim;
```

## prints {"mode":"copy"}: code

```
/[/]\/\u0aBc/mgi;

```
