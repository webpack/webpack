## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] =>[7,9] ([10,11] num[11,12] ?[13,14] {[15,16] }[16,17] .[17,18] name[18,19] :[20,21] num[22,23] )[23,24] ;[24,25] name[26,27] =[28,29] ([30,31] )[31,32] =>[33,35] ([36,37] num[37,38] ?[39,40] {[41,42] }[42,43] +/-[44,45] num[46,47] :[48,49] num[50,51] )[51,52] ;[52,53] name[54,55] =[56,57] ([58,59] )[59,60] =>[61,63] ([64,65] num[65,66] ?[67,68] {[69,70] name[71,72] :[72,73] num[74,75] }[76,77] :[78,79] num[80,81] )[81,82] ;[82,83] name[84,85] =[86,87] ([88,89] )[89,90] =>[91,93] ([94,95] num[95,96] ?[97,98] name[99,100] :[101,102] num[103,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[4,24] expression
        body: ConditionalExpression[11,23]
          test: Literal[11,12] value=1 raw="1"
          consequent: MemberExpression[15,19]
            object: ObjectExpression[15,17]
            property: Identifier[18,19] name="x"
          alternate: Literal[22,23] value=0 raw="0"
  body[1]: ExpressionStatement[26,53]
    expression: AssignmentExpression[26,52] operator="="
      left: Identifier[26,27] name="g"
      right: ArrowFunctionExpression[30,52] expression
        body: ConditionalExpression[37,51]
          test: Literal[37,38] value=1 raw="1"
          consequent: BinaryExpression[41,47] operator="+"
            left: ObjectExpression[41,43]
            right: Literal[46,47] value=1 raw="1"
          alternate: Literal[50,51] value=0 raw="0"
  body[2]: ExpressionStatement[54,83]
    expression: AssignmentExpression[54,82] operator="="
      left: Identifier[54,55] name="h"
      right: ArrowFunctionExpression[58,82] expression
        body: ConditionalExpression[65,81]
          test: Literal[65,66] value=1 raw="1"
          consequent: ObjectExpression[69,77]
            properties: Property[71,75] kind="init"
              key: Identifier[71,72] name="a"
              value: Literal[74,75] value=1 raw="1"
          alternate: Literal[80,81] value=0 raw="0"
  body[3]: ExpressionStatement[84,106]
    expression: AssignmentExpression[84,105] operator="="
      left: Identifier[84,85] name="k"
      right: ArrowFunctionExpression[88,105] expression
        body: ConditionalExpression[95,104]
          test: Literal[95,96] value=1 raw="1"
          consequent: Identifier[99,100] name="a"
          alternate: Literal[103,104] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
f = () => 1 ? {}.x : 0;
g = () => 1 ? {} + 1 : 0;
h = () => 1 ? { a: 1 } : 0;
k = () => 1 ? a : 0;
```

## prints {"mode":"minify"}: code

```
f=()=>1?{}.x:0;g=()=>1?{}+1:0;h=()=>1?{a:1}:0;k=()=>1?a:0;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
f=()=>({}.x),g=()=>({}+1),h=()=>({a:1}),k=()=>a;
```

## prints {"mode":"copy"}: code

```
f = () => (1 ? {}.x : 0);
g = () => (1 ? {} + 1 : 0);
h = () => (1 ? { a: 1 } : 0);
k = () => (1 ? a : 0);

```
