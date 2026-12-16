## tokenizes: tokens

```
([0,1] void[1,5] name[6,9] )[9,10] ??[11,13] +/-[14,15] name[15,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: LogicalExpression[0,18] operator="??"
      left: UnaryExpression[1,9] prefix operator="void"
        argument: Identifier[6,9] name="foo"
      right: UnaryExpression[14,18] prefix operator="+"
        argument: Identifier[15,18] name="obj"
```

## prints {"mode":"beautify"}: code

```
void foo ?? +obj;
```

## prints {"mode":"minify"}: code

```
void foo??+obj;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,+obj;
```

## prints {"mode":"copy"}: code

```
(void foo) ?? +obj;

```
