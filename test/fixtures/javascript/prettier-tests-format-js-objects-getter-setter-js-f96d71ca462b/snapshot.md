## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] name[9,12] )[12,13] {[14,15] }[15,16] }[17,18] )[18,19] ;[19,20] ([21,22] {[22,23] name[24,27] name[28,29] ([29,30] )[30,31] {[32,33] return[34,40] num[41,42] }[43,44] }[45,46] )[46,47] ;[47,48] ([49,50] {[50,51] name[52,55] name[56,57] ([57,58] name[58,59] )[59,60] {[61,62] }[62,63] }[64,65] )[65,66] ;[66,67] ([68,69] {[69,70] name[71,74] name[75,76] ([76,77] )[77,78] {[79,80] }[80,81] }[82,83] )[83,84] ;[84,85] end=86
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
  body[2]: ExpressionStatement[49,67]
    expression: ObjectExpression[50,65]
      properties: Property[52,63] kind="set"
        key: Identifier[56,57] name="x"
        value: FunctionExpression[57,63]
          params: Identifier[58,59] name="a"
          body: BlockStatement[61,63]
  body[3]: ExpressionStatement[68,85]
    expression: ObjectExpression[69,83]
      properties: Property[71,81] kind="get"
        key: Identifier[75,76] name="x"
        value: FunctionExpression[76,81]
          body: BlockStatement[79,81]
```

## prints {"mode":"beautify"}: code

```
({ set x(foo) {} });
(
  {
    get x() {
      return 1;
    }
  }
);
({ set x(a) {} });
({ get x() {} });
```

## prints {"mode":"minify"}: code

```
({set x(foo){}});({get x(){return 1}});({set x(a){}});({get x(){}});
```

## prints {"mode":"copy"}: code

```
({ set x(foo) {} });
({ get x() { return 1 } });
({ set x(a) {} });
({ get x() {} });

```
