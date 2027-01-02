## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] name[8,9] ][9,10] ([10,11] )[11,12] {[12,13] }[13,14] name[14,20] [[20,21] string[21,24|22,23]="b" ][24,25] =[25,26] num[26,27] ;[27,28] privateId[28,30|29,30]="p" ;[30,31] name[31,34] [[34,35] name[35,36] ][36,37] ([37,38] )[38,39] {[39,40] }[40,41] name[41,47] {[47,48] }[48,49] name[49,55] name[56,57] =[57,58] num[58,59] }[59,60] )[60,61] ,[61,62] name[62,63] =[63,64] ([64,65] class[65,70] {[70,71] [[71,72] name[72,73] ][73,74] }[74,75] ,[75,76] num[76,77] )[77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,79]
    expression: SequenceExpression[0,78]
      expressions[0]: ClassExpression[1,60]
        body: ClassBody[6,60]
          body[0]: MethodDefinition[7,14] computed kind="method"
            key: Identifier[8,9] name="a"
            value: FunctionExpression[10,14]
              body: BlockStatement[12,14]
          body[1]: PropertyDefinition[14,28] computed static
            key: Literal[21,24] value="b" raw="\"b\""
            value: Literal[26,27] value=1 raw="1"
          body[2]: PropertyDefinition[28,31]
            key: PrivateIdentifier[28,30] name="p"
          body[3]: MethodDefinition[31,41] computed kind="get"
            key: Identifier[35,36] name="c"
            value: FunctionExpression[37,41]
              body: BlockStatement[39,41]
          body[4]: StaticBlock[41,49]
          body[5]: PropertyDefinition[49,59] static
            key: Identifier[56,57] name="d"
            value: Literal[58,59] value=1 raw="1"
      expressions[1]: AssignmentExpression[62,78] operator="="
        left: Identifier[62,63] name="x"
        right: SequenceExpression[65,77]
          expressions[0]: ClassExpression[65,75]
            body: ClassBody[70,75]
              body: PropertyDefinition[71,74] computed
                key: Identifier[72,73] name="e"
          expressions[1]: Literal[76,77] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    [a]() {}
    static ["b"]=1;
    #p;
    get [c]() {}
    static {}
    static d=1;
  }
),
x =
  (
    class {
      [e];
    },
    1
  );
```

## prints {"mode":"minify"}: code

```
(class{[a](){}static["b"]=1;#p;get[c](){}static{}static d=1}),x=(class{[e]},1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{[a](){}static b=1;get[c](){}static d=1}),x=(class{[e]},1);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
(class{[a](){}static b=1;get[c](){}static d=1}),x=(class{[e]},1);
```

## prints {"mode":"copy"}: code

```
(class{[a](){}static["b"]=1;#p;get[c](){}static{}static d=1}),x=(class{[e]},1);
```
