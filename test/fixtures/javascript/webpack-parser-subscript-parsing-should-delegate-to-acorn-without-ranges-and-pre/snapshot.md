## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ([3,4] name[4,5] )[5,6] [[6,7] name[7,8] ][8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: MemberExpression[0,9] computed
      object: CallExpression[0,6]
        callee: MemberExpression[0,3]
          object: Identifier[0,1] name="a"
          property: Identifier[2,3] name="b"
        arguments: Identifier[4,5] name="c"
      property: Identifier[7,8] name="d"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a.b(c)[d];
```

## parses {"options":{"ranges":false}}: estree

```
Program[0,10](body=[ExpressionStatement[0,10](expression=MemberExpression[0,9](object=CallExpression[0,6](callee=MemberExpression[0,3](object=Identifier[0,1](name="a") property=Identifier[2,3](name="b") computed=false optional=false) arguments=[Identifier[4,5](name="c")] optional=false) property=Identifier[7,8](name="d") computed=true optional=false))] sourceType="script")
```
