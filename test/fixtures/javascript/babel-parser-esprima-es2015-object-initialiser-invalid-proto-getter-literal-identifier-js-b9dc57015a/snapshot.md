## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,14] ([14,15] )[15,16] {[16,17] }[17,18] ,[18,19] string[20,31|21,30]="__proto__" :[31,32] null[33,37] ,[37,38] name[39,48] :[48,49] null[50,54] ,[54,55] }[56,57] )[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: ObjectExpression[1,57]
      properties[0]: Property[3,18] kind="get"
        key: Identifier[7,14] name="__proto"
        value: FunctionExpression[14,18]
          body: BlockStatement[16,18]
      properties[1]: Property[20,37] kind="init"
        key: Literal[20,31] value="__proto__" raw="\"__proto__\""
        value: Literal[33,37] raw="null"
      properties[2]: Property[39,54] kind="init"
        key: Identifier[39,48] name="__proto__"
        value: Literal[50,54] raw="null"
```

## parses: errors

```
warning[39,48]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:39)
```
