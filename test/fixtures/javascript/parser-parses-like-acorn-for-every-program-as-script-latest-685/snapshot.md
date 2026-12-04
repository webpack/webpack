## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,10] {[11,12] name[13,22] :[22,23] num[24,25] ,[25,26] name[27,36] :[36,37] num[38,39] }[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: AssignmentExpression[0,41] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,41] prefix operator="typeof"
        argument: ObjectExpression[11,41]
          properties[0]: Property[13,25] kind="init"
            key: Identifier[13,22] name="__proto__"
            value: Literal[24,25] value=1 raw="1"
          properties[1]: Property[27,39] kind="init"
            key: Identifier[27,36] name="__proto__"
            value: Literal[38,39] value=2 raw="2"
```

## parses: errors

```
warning[27,36]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:27)
```
