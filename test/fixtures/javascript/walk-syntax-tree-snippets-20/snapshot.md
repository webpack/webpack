## tokenizes: tokens

```
var[0,3] {[4,5] name[6,8] =[9,10] num[11,12] ,[12,13] name[14,16] :[16,17] name[18,20] }[21,22] =[23,24] name[25,30] name[31,33] ([33,34] )[34,35] ;[35,36] ([37,38] {[38,39] name[40,42] ,[42,43] name[44,46] }[47,48] =[49,50] name[51,53] ([53,54] )[54,55] )[55,56] ;[56,57] ([58,59] {[59,60] name[61,63] }[64,65] =[66,67] {[68,69] name[70,72] }[73,74] =[75,76] name[77,79] ([79,80] )[80,81] )[81,82] ;[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: ObjectPattern[4,22]
        properties[0]: Property[6,12] shorthand kind="init"
          key: Identifier[6,8] name="d1"
          value: AssignmentPattern[6,12]
            left: Identifier[6,8] name="d1"
            right: Literal[11,12] value=2 raw="2"
        properties[1]: Property[14,20] kind="init"
          key: Identifier[14,16] name="d2"
          value: Identifier[18,20] name="d3"
      init: AwaitExpression[25,35]
        argument: CallExpression[31,35]
          callee: Identifier[31,33] name="fn"
  body[1]: ExpressionStatement[37,57]
    expression: AssignmentExpression[38,55] operator="="
      left: ObjectPattern[38,48]
        properties[0]: Property[40,42] shorthand kind="init"
          key: Identifier[40,42] name="d4"
          value: Identifier[40,42] name="d4"
        properties[1]: Property[44,46] shorthand kind="init"
          key: Identifier[44,46] name="d5"
          value: Identifier[44,46] name="d5"
      right: CallExpression[51,55]
        callee: Identifier[51,53] name="fn"
  body[2]: ExpressionStatement[58,83]
    expression: AssignmentExpression[59,81] operator="="
      left: ObjectPattern[59,65]
        properties: Property[61,63] shorthand kind="init"
          key: Identifier[61,63] name="d6"
          value: Identifier[61,63] name="d6"
      right: AssignmentExpression[68,81] operator="="
        left: ObjectPattern[68,74]
          properties: Property[70,72] shorthand kind="init"
            key: Identifier[70,72] name="d7"
            value: Identifier[70,72] name="d7"
        right: CallExpression[77,81]
          callee: Identifier[77,79] name="fn"
```

## prints {"mode":"beautify"}: code

```
var { d1 = 2, d2: d3 } = await fn();
({ d4, d5 } = fn());
({ d6 } = ({ d7 } = fn()));
```

## prints {"mode":"minify"}: code

```
var{d1=2,d2:d3}=await fn();({d4,d5}=fn());({d6}=({d7}=fn()));
```

## prints {"mode":"copy"}: code

```
var { d1 = 2, d2: d3 } = await fn(); ({ d4, d5 } = fn()); ({ d6 } = { d7 } = fn());
```
