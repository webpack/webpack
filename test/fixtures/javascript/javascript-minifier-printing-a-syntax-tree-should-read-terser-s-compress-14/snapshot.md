## tokenizes: tokens

```
name[0,5] =[5,6] num[6,7] ;[7,8] name[8,9] ([9,10] name[10,15] )[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,5] name="DEBUG"
      right: Literal[6,7] value=1 raw="1"
  body[1]: ExpressionStatement[8,17]
    expression: CallExpression[8,16]
      callee: Identifier[8,9] name="g"
      arguments: Identifier[10,15] name="DEBUG"
```

## prints {"mode":"beautify"}: code

```
DEBUG = 1;
g(DEBUG);
```

## prints {"mode":"minify"}: code

```
DEBUG=1;g(DEBUG);
```

## prints {"mode":"minify","compress":{"global_defs":{"DEBUG":false,"VERSION":"1.2","@code":"x","O":{}}},"mangle":false}: code

```
DEBUG=1,g(DEBUG);
```

## prints {"mode":"copy"}: code

```
DEBUG=1;g(DEBUG);
```
