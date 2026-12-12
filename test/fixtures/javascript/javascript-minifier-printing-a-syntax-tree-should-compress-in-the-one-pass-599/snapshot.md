## tokenizes: tokens

```
name[0,1] ([1,2] void[2,6] num[7,8] ??[8,10] {[10,11] }[11,12] )[12,13] ;[13,14] name[14,15] ([15,16] void[16,20] name[21,22] ([22,23] )[23,24] ??[24,26] num[26,27] )[27,28] ;[28,29] ([29,30] {[30,31] }[31,32] ??[32,34] name[34,35] ([35,36] )[36,37] )[37,38] .[38,39] name[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,1] name="x"
      arguments: LogicalExpression[2,12] operator="??"
        left: UnaryExpression[2,8] prefix operator="void"
          argument: Literal[7,8] value=0 raw="0"
        right: ObjectExpression[10,12]
  body[1]: ExpressionStatement[14,29]
    expression: CallExpression[14,28]
      callee: Identifier[14,15] name="x"
      arguments: LogicalExpression[16,27] operator="??"
        left: UnaryExpression[16,24] prefix operator="void"
          argument: CallExpression[21,24]
            callee: Identifier[21,22] name="f"
        right: Literal[26,27] value=1 raw="1"
  body[2]: ExpressionStatement[29,40]
    expression: MemberExpression[29,40]
      object: LogicalExpression[30,37] operator="??"
        left: ObjectExpression[30,32]
        right: CallExpression[34,37]
          callee: Identifier[34,35] name="g"
      property: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
x(void 0 ?? {});
x(void f() ?? 1);
({} ?? g()).x;
```

## prints {"mode":"minify"}: code

```
x(void 0??{});x(void f()??1);({}??g()).x;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x({}),x((f(),1));({}).x;
```

## prints {"mode":"copy"}: code

```
x(void 0??{});x(void f()??1);({}??g()).x
```
