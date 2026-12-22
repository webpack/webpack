## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] ([4,5] name[5,6] ([6,7] `[7,8] template[8,9] `[9,10] )[10,11] ,[11,12] name[12,13] )[13,14] )[14,15] name[15,16] ([16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: IfStatement[0,18]
    test: UnaryExpression[3,14] prefix operator="!"
      argument: SequenceExpression[5,13]
        expressions[0]: CallExpression[5,11]
          callee: Identifier[5,6] name="a"
          arguments: TemplateLiteral[7,10]
            quasis: TemplateElement[8,9] value={"raw":"x","cooked":"x"} tail
        expressions[1]: Identifier[12,13] name="b"
    consequent: ExpressionStatement[15,18]
      expression: CallExpression[15,18]
        callee: Identifier[15,16] name="c"
```

## prints {"mode":"beautify"}: code

```
if (!(a(`x`), b)) c();
```

## prints {"mode":"minify"}: code

```
if(!(a(`x`),b))c();
```

## prints {"mode":"copy"}: code

```
if(!(a(`x`),b))c()
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
(a(`x`),b)||c();
```
