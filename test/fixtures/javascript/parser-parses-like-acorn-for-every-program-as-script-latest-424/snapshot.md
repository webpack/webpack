## tokenizes: tokens

```
name[0,1] =[2,3] function[4,17]="function" error[4,17]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[4,23]
        body: BlockStatement[21,23]
```

## parses: errors

```
warning[4,17]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword function (1:4)
```
