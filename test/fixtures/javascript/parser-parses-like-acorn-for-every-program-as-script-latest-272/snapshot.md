## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,11] :[11,12] num[13,14] ,[14,15] name[16,21] :[21,22] num[23,24] ,[24,25] name[26,31] :[31,32] num[33,34] ,[34,35] name[36,39] :[39,40] num[41,42] ,[42,43] name[44,50] :[50,51] num[52,53] }[54,55] ;[55,56] name[57,58] .[58,59] name[59,64] ;[64,65] name[66,67] .[67,68] name[68,73] ;[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: ExpressionStatement[0,56]
    expression: AssignmentExpression[0,55] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,55]
        properties[0]: Property[6,14] kind="init"
          key: Identifier[6,11] name="await"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,24] kind="init"
          key: Identifier[16,21] name="yield"
          value: Literal[23,24] value=2 raw="2"
        properties[2]: Property[26,34] kind="init"
          key: Identifier[26,31] name="async"
          value: Literal[33,34] value=3 raw="3"
        properties[3]: Property[36,42] kind="init"
          key: Identifier[36,39] name="let"
          value: Literal[41,42] value=4 raw="4"
        properties[4]: Property[44,53] kind="init"
          key: Identifier[44,50] name="static"
          value: Literal[52,53] value=5 raw="5"
  body[1]: ExpressionStatement[57,65]
    expression: MemberExpression[57,64]
      object: Identifier[57,58] name="x"
      property: Identifier[59,64] name="await"
  body[2]: ExpressionStatement[66,74]
    expression: MemberExpression[66,73]
      object: Identifier[66,67] name="x"
      property: Identifier[68,73] name="yield"
```

## prints {"mode":"beautify"}: code

```
x = { await: 1, yield: 2, async: 3, let: 4, static: 5 };
x.await;
x.yield;
```

## prints {"mode":"minify"}: code

```
x={await:1,yield:2,async:3,let:4,static:5};x.await;x.yield;
```

## prints {"mode":"copy"}: code

```
x = { await: 1, yield: 2, async: 3, let: 4, static: 5 }; x.await; x.yield;
```
