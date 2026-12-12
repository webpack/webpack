## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] name[3,8] ,[8,9] name[9,16] }[16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: Identifier[0,1] name="g"
      arguments: ObjectExpression[2,17]
        properties[0]: Property[3,8] shorthand kind="init"
          key: Identifier[3,8] name="DEBUG"
          value: Identifier[3,8] name="DEBUG"
        properties[1]: Property[9,16] shorthand kind="init"
          key: Identifier[9,16] name="VERSION"
          value: Identifier[9,16] name="VERSION"
```

## prints {"mode":"beautify"}: code

```
g({ DEBUG: DEBUG, VERSION: VERSION });
```

## prints {"mode":"minify"}: code

```
g({DEBUG:DEBUG,VERSION:VERSION});
```

## prints {"mode":"minify","compress":{"global_defs":{"DEBUG":false,"VERSION":"1.2","@code":"x","O":{}}},"mangle":false,"ecma":2015}: code

```
g({DEBUG:!1,VERSION:"1.2"});
```

## prints {"mode":"copy"}: code

```
g({DEBUG,VERSION});
```
