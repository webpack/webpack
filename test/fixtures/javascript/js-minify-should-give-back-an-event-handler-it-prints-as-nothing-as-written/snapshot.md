## tokenizes: tokens

```
void[0,4] num[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: UnaryExpression[0,6] prefix operator="void"
      argument: Literal[5,6] value=0 raw="0"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
void 0;
```

## prints {"print":"jsMinify","as":"event-handler"}: code

```
void 0;
```
