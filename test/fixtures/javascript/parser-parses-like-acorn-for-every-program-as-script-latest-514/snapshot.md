## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] name[6,7] ?.[7,9] name[9,10] }[11,12] =[13,14] name[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[1,16] operator="="
      left: ObjectPattern[1,12]
        properties: Property[3,10] kind="init"
          key: Identifier[3,4] name="a"
          value: ChainExpression[6,10]
            expression: MemberExpression[6,10] optional
              object: Identifier[6,7] name="b"
              property: Identifier[9,10] name="c"
      right: Identifier[15,16] name="d"
```

## parses: errors

```
warning[6,7]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:6)
```
