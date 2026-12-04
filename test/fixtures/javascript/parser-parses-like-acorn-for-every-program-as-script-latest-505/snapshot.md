## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,8] =[9,10] num[11,12] )[12,13] }[14,15] =[16,17] name[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[1,19] operator="="
      left: ObjectPattern[1,15]
        properties: Property[3,13] kind="init"
          key: Identifier[3,4] name="a"
          value: AssignmentPattern[7,12]
            left: Identifier[7,8] name="b"
            right: Literal[11,12] value=1 raw="1"
      right: Identifier[18,19] name="c"
```

## parses: errors

```
warning[6,7]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:6)
```
