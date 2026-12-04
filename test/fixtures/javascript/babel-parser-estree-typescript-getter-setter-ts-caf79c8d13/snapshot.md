## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] name[9,12] )[12,13] {[14,15] }[15,16] }[17,18] )[18,19] ;[19,20] ([21,22] {[22,23] name[24,27] name[28,29] ([29,30] )[30,31] {[32,33] return[34,40] num[41,42] }[43,44] }[45,46] )[46,47] ;[47,48] ([49,50] {[50,51] name[52,55] name[56,57] ([57,58] )[58,59] {[60,61] }[61,62] }[63,64] )[64,65] ;[65,66] ([67,68] {[68,69] name[70,73] name[74,75] ([75,76] name[76,77] )[77,78] {[79,80] }[80,81] }[82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ObjectExpression[1,18]
      properties: Property[3,16] kind="set"
        key: Identifier[7,8] name="x"
        value: FunctionExpression[8,16]
          params: Identifier[9,12] name="foo"
          body: BlockStatement[14,16]
  body[1]: ExpressionStatement[21,48]
    expression: ObjectExpression[22,46]
      properties: Property[24,44] kind="get"
        key: Identifier[28,29] name="x"
        value: FunctionExpression[29,44]
          body: BlockStatement[32,44]
            body: ReturnStatement[34,42]
              argument: Literal[41,42] value=1 raw="1"
  body[2]: ExpressionStatement[49,66]
    expression: ObjectExpression[50,64]
      properties: Property[52,62] kind="set"
        key: Identifier[56,57] name="x"
        value: FunctionExpression[57,62]
          body: BlockStatement[60,62]
  body[3]: ExpressionStatement[67,85]
    expression: ObjectExpression[68,83]
      properties: Property[70,81] kind="get"
        key: Identifier[74,75] name="x"
        value: FunctionExpression[75,81]
          params: Identifier[76,77] name="x"
          body: BlockStatement[79,81]
```

## parses: errors

```
warning[57,58]:bad-setter-arity warning[75,76]:bad-getter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: setter should have exactly one param (3:8)
```
