## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] function[3,11] *[11,12] ([12,13] )[13,14] {[14,15] }[15,16] )[16,17] ([17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,19]
        callee: FunctionExpression[3,16] generator
          body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
x = function* () {}();
```

## prints {"mode":"minify"}: code

```
x=function*(){}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x=function*(){}();
```

## prints {"mode":"copy"}: code

```
x=(function*(){})()
```
