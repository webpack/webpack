## tokenizes: tokens

```
var[0,3] name[4,13] =[13,14] num[14,15] ;[15,16] new[16,19] name[20,23] ([23,24] name[24,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,13] name="undefined"
      init: Literal[14,15] value=1 raw="1"
  body[1]: ExpressionStatement[16,34]
    expression: NewExpression[16,34]
      callee: Identifier[20,23] name="Set"
      arguments: Identifier[24,33] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var undefined = 1;
new Set(undefined);
```

## prints {"mode":"minify"}: code

```
var undefined=1;new Set(undefined);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
var undefined=1;new Set(undefined);
```

## prints {"mode":"copy"}: code

```
var undefined=1;new Set(undefined)
```
