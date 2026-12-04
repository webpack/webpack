## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,15] :[15,16] num[17,19] ,[19,20] name[21,30] :[30,31] num[32,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,36]
        properties[0]: Property[6,19] kind="init"
          key: Identifier[6,15] name="__proto__"
          value: Literal[17,19] value=42 raw="42"
        properties[1]: Property[21,34] kind="init"
          key: Identifier[21,30] name="__proto__"
          value: Literal[32,34] value=43 raw="43"
```

## parses: errors

```
warning[21,30]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:21)
```
