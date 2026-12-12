## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] ([3,4] [[4,5] ][5,6] ?[6,7] num[7,8] :[8,9] num[9,10] )[10,11] ||[11,13] num[13,14] ,[14,15] ([15,16] num[16,17] ?[17,18] num[18,19] :[19,20] num[20,21] )[21,22] ||[22,24] num[24,25] ,[25,26] ([26,27] num[27,28] ?[28,29] string[29,32|30,31]="a" :[32,33] num[33,34] )[34,35] .[35,36] name[36,42] ,[42,43] [[43,44] name[44,45] ([45,46] )[46,47] ][47,48] ?[48,49] num[49,50] :[50,51] num[51,52] ,[52,53] `[53,54] template[54,54] ${[54,56] [[56,57] ][57,58] ?[58,59] string[59,62|60,61]="a" :[62,63] string[63,66|64,65]="b" }[66,67] template[67,67] `[67,68] ][68,69] ;[69,70] name[70,71] =[71,72] typeof[72,78] ([78,79] num[79,80] ?[80,81] name[81,82] :[82,83] num[83,84] )[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,70]
    expression: AssignmentExpression[0,69] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,69]
        elements[0]: LogicalExpression[3,14] operator="||"
          left: ConditionalExpression[4,10]
            test: ArrayExpression[4,6]
            consequent: Literal[7,8] value=1 raw="1"
            alternate: Literal[9,10] value=0 raw="0"
          right: Literal[13,14] value=2 raw="2"
        elements[1]: LogicalExpression[15,25] operator="||"
          left: ConditionalExpression[16,21]
            test: Literal[16,17] value=1 raw="1"
            consequent: Literal[18,19] value=1 raw="1"
            alternate: Literal[20,21] value=0 raw="0"
          right: Literal[24,25] value=2 raw="2"
        elements[2]: MemberExpression[26,42]
          object: ConditionalExpression[27,34]
            test: Literal[27,28] value=1 raw="1"
            consequent: Literal[29,32] value="a" raw="\"a\""
            alternate: Literal[33,34] value=0 raw="0"
          property: Identifier[36,42] name="length"
        elements[3]: ConditionalExpression[43,52]
          test: ArrayExpression[43,48]
            elements: CallExpression[44,47]
              callee: Identifier[44,45] name="f"
          consequent: Literal[49,50] value=1 raw="1"
          alternate: Literal[51,52] value=0 raw="0"
        elements[4]: TemplateLiteral[53,68]
          quasis[0]: TemplateElement[54,54] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[67,67] value={"raw":"","cooked":""} tail
          expressions: ConditionalExpression[56,66]
            test: ArrayExpression[56,58]
            consequent: Literal[59,62] value="a" raw="\"a\""
            alternate: Literal[63,66] value="b" raw="\"b\""
  body[1]: ExpressionStatement[70,85]
    expression: AssignmentExpression[70,85] operator="="
      left: Identifier[70,71] name="y"
      right: UnaryExpression[72,85] prefix operator="typeof"
        argument: ConditionalExpression[79,84]
          test: Literal[79,80] value=1 raw="1"
          consequent: Identifier[81,82] name="a"
          alternate: Literal[83,84] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    ([] ? 1 : 0) || 2,
    (1 ? 1 : 0) || 2,
    (1 ? "a" : 0).length,
    [f()] ? 1 : 0,
    `${[] ? "a" : "b"}`
  ];
y = typeof (1 ? a : 0);
```

## prints {"mode":"minify"}: code

```
x=[([]?1:0)||2,(1?1:0)||2,(1?"a":0).length,[f()]?1:0,`${[]?"a":"b"}`];y=typeof(1?a:0);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[1,1,1,(f(),1),"a"],y=typeof(0,a);
```

## prints {"mode":"copy"}: code

```
x=[([]?1:0)||2,(1?1:0)||2,(1?"a":0).length,[f()]?1:0,`${[]?"a":"b"}`];y=typeof(1?a:0)

```
