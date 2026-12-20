## tokenizes: tokens

```
comment[0,46|2,46|0,2]// num[47,48] ?[49,50] name[51,52] =>[53,55] ([56,57] name[57,60] _=[61,63] name[64,65] )[65,66] :[67,68] name[69,70] =>[71,73] num[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ExpressionStatement[47,76]
    expression: ConditionalExpression[47,75]
      test: Literal[47,48] value=0 raw="0"
      consequent: ArrowFunctionExpression[51,66] expression
        params: Identifier[51,52] name="v"
        body: AssignmentExpression[57,65] operator="+="
          left: Identifier[57,60] name="sum"
          right: Identifier[64,65] name="v"
      alternate: ArrowFunctionExpression[69,75] expression
        params: Identifier[69,70] name="v"
        body: Literal[74,75] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
0 ? (v) => sum += v : (v) => 0;
```

## prints {"mode":"minify"}: code

```
0?v=>sum+=v:v=>0;
```

## prints {"mode":"copy"}: code

```
// https://github.com/babel/babel/issues/11038
0 ? v => (sum += v) : v => 0;

```
