## tokenizes: tokens

```
with[0,4] ([5,6] name[6,9] )[9,10] {[11,12] name[13,14] =[15,16] num[17,18] ;[18,19] }[20,21] name[22,28] .[28,29] name[29,36] =[37,38] name[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="script"
  body[0]: WithStatement[0,21]
    object: Identifier[6,9] name="obj"
    body: BlockStatement[11,21]
      body: ExpressionStatement[13,19]
        expression: AssignmentExpression[13,18] operator="="
          left: Identifier[13,14] name="x"
          right: Literal[17,18] value=1 raw="1"
  body[1]: ExpressionStatement[22,41]
    expression: AssignmentExpression[22,40] operator="="
      left: MemberExpression[22,36]
        object: Identifier[22,28] name="module"
        property: Identifier[29,36] name="exports"
      right: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"auto"}}: errors

```
error[0,4]:strict-with
```
