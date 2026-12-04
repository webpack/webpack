## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ([3,4] name[4,5] )[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      arguments: Identifier[4,5] name="c"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a.b(c);
```

## parses {"options":{"ecmaVersion":10}}: estree

```
Program[0,7](body=[ExpressionStatement[0,7](expression=CallExpression[0,6](callee=MemberExpression[0,3](object=Identifier[0,1](name="a") property=Identifier[2,3](name="b") computed=false) arguments=[Identifier[4,5](name="c")]))] sourceType="script")
```
