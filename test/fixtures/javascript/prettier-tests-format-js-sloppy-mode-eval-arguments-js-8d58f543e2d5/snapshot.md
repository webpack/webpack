## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[22,26] =[27,28] num[29,30] name[33,42] =[43,44] name[45,54] ;[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="script"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,15] name="myfunc"
    body: BlockStatement[18,57]
      body[0]: ExpressionStatement[22,30]
        expression: AssignmentExpression[22,30] operator="="
          left: Identifier[22,26] name="eval"
          right: Literal[29,30] value=1 raw="1"
      body[1]: ExpressionStatement[33,55]
        expression: AssignmentExpression[33,54] operator="="
          left: Identifier[33,42] name="arguments"
          right: Identifier[45,54] name="arguments"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (2:2)
```
