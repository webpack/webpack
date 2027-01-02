## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] [[13,14] regexp[14,17|15,16]=/a/ ][17,18] }[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ClassExpression[1,19]
      body: ClassBody[6,19]
        body: PropertyDefinition[7,18] computed static
          key: Literal[14,17] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static [/a/];
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static[/a/]});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{static[/a/]});
```

## prints {"mode":"copy"}: code

```
(class{static[/a/]})
```
