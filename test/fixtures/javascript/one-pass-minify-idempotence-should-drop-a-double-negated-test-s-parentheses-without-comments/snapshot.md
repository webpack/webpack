## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] !/~[4,5] ([5,6] name[6,9] .[9,10] name[10,11] =[11,12] name[12,15] ([15,16] )[16,17] )[17,18] )[18,19] name[19,22] ([22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: IfStatement[0,25]
    test: UnaryExpression[3,18] prefix operator="!"
      argument: UnaryExpression[4,18] prefix operator="!"
        argument: AssignmentExpression[6,17] operator="="
          left: MemberExpression[6,11]
            object: Identifier[6,9] name="obj"
            property: Identifier[10,11] name="y"
          right: CallExpression[12,17]
            callee: Identifier[12,15] name="foo"
    consequent: ExpressionStatement[19,25]
      expression: CallExpression[19,24]
        callee: Identifier[19,22] name="use"
```

## prints {"mode":"beautify"}: code

```
if (!!(obj.y = foo())) use();
```

## prints {"mode":"minify"}: code

```
if(!!(obj.y=foo()))use();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":false}}: code

```
(obj.y=foo())&&use();
```

## prints {"mode":"copy"}: code

```
if(!!(obj.y=foo()))use();
```
