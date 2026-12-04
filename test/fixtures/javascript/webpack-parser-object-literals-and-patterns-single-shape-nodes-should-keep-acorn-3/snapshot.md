## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,15] :[15,16] num[17,18] ,[18,19] string[20,31|21,30]="__proto__" :[31,32] num[33,34] }[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,36]
        properties[0]: Property[6,18] kind="init"
          key: Identifier[6,15] name="__proto__"
          value: Literal[17,18] value=1 raw="1"
        properties[1]: Property[20,34] kind="init"
          key: Literal[20,31] value="__proto__" raw="\"__proto__\""
          value: Literal[33,34] value=2 raw="2"
```

## parses: errors

```
warning[20,31]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:20)
```
