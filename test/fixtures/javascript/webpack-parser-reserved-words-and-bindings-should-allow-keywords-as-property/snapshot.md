## tokenizes: tokens

```
name[0,3] .[3,4] class[4,9] ;[9,10] name[11,14] .[14,15] name[15,19] ;[19,20] ([21,22] {[22,23] if[24,26] :[26,27] num[28,29] ,[29,30] default[31,38] :[38,39] num[40,41] }[42,43] )[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: MemberExpression[0,9]
      object: Identifier[0,3] name="obj"
      property: Identifier[4,9] name="class"
  body[1]: ExpressionStatement[11,20]
    expression: MemberExpression[11,19]
      object: Identifier[11,14] name="obj"
      property: Identifier[15,19] name="enum"
  body[2]: ExpressionStatement[21,45]
    expression: ObjectExpression[22,43]
      properties[0]: Property[24,29] kind="init"
        key: Identifier[24,26] name="if"
        value: Literal[28,29] value=1 raw="1"
      properties[1]: Property[31,41] kind="init"
        key: Identifier[31,38] name="default"
        value: Literal[40,41] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
obj.class;
obj.enum;
({ if: 1, default: 2 });
```

## prints {"mode":"minify"}: code

```
obj.class;obj.enum;({if:1,default:2});
```

## prints {"mode":"copy"}: code

```
obj.class; obj.enum; ({ if: 1, default: 2 });
```
