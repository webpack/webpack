## tokenizes: tokens

```
([0,1] {[1,2] name[3,7] :[7,8] name[9,10] ?.[10,12] name[12,13] }[14,15] =[16,17] {[18,19] }[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[1,20] operator="="
      left: ObjectPattern[1,15]
        properties: Property[3,13] kind="init"
          key: Identifier[3,7] name="prop"
          value: ChainExpression[9,13]
            expression: MemberExpression[9,13] optional
              object: Identifier[9,10] name="a"
              property: Identifier[12,13] name="b"
      right: ObjectExpression[18,20]
```

## parses: errors

```
warning[9,10]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:9)
```
