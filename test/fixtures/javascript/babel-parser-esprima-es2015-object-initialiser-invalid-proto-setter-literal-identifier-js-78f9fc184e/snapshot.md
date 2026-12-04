## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,16] ([16,17] name[17,18] )[18,19] {[19,20] }[20,21] ,[21,22] string[23,34|24,33]="__proto__" :[34,35] null[36,40] ,[40,41] name[42,51] :[51,52] null[53,57] ,[57,58] }[59,60] )[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,61]
    expression: ObjectExpression[1,60]
      properties[0]: Property[3,21] kind="set"
        key: Identifier[7,16] name="__proto__"
        value: FunctionExpression[16,21]
          params: Identifier[17,18] name="x"
          body: BlockStatement[19,21]
      properties[1]: Property[23,40] kind="init"
        key: Literal[23,34] value="__proto__" raw="\"__proto__\""
        value: Literal[36,40] raw="null"
      properties[2]: Property[42,57] kind="init"
        key: Identifier[42,51] name="__proto__"
        value: Literal[53,57] raw="null"
```

## parses: errors

```
warning[42,51]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:42)
```
