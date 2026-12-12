## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] +/-[3,4] name[4,5] ==/!=/===/!==[5,8] num[8,9] ,[9,10] +/-[10,11] name[11,12] ==/!=/===/!==[12,15] +/-[15,16] num[16,17] ,[17,18] typeof[18,24] name[25,26] ==/!=/===/!==[26,29] `[29,30] template[30,36] `[36,37] ,[37,38] `[38,39] template[39,45] `[45,46] ==/!=/===/!==[46,49] typeof[49,55] name[56,57] ,[57,58] ([58,59] name[59,60] =[60,61] num[61,62] )[62,63] ==/!=/===/!==[63,66] num[66,67] ,[67,68] ([68,69] name[69,70] |[70,71] num[71,72] )[72,73] ==/!=/===/!==[73,76] num[76,77] ,[77,78] `[78,79] template[79,80] ${[80,82] name[82,83] }[83,84] template[84,84] `[84,85] ==/!=/===/!==[85,88] `[88,89] template[89,90] `[90,91] ][91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: ExpressionStatement[0,92]
    expression: AssignmentExpression[0,92] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,92]
        elements[0]: BinaryExpression[3,9] operator="==="
          left: UnaryExpression[3,5] prefix operator="+"
            argument: Identifier[4,5] name="a"
          right: Literal[8,9] value=0 raw="0"
        elements[1]: BinaryExpression[10,17] operator="!=="
          left: UnaryExpression[10,12] prefix operator="+"
            argument: Identifier[11,12] name="a"
          right: UnaryExpression[15,17] prefix operator="-"
            argument: Literal[16,17] value=1 raw="1"
        elements[2]: BinaryExpression[18,37] operator="==="
          left: UnaryExpression[18,26] prefix operator="typeof"
            argument: Identifier[25,26] name="a"
          right: TemplateLiteral[29,37]
            quasis: TemplateElement[30,36] value={"raw":"number","cooked":"number"} tail
        elements[3]: BinaryExpression[38,57] operator="!=="
          left: TemplateLiteral[38,46]
            quasis: TemplateElement[39,45] value={"raw":"number","cooked":"number"} tail
          right: UnaryExpression[49,57] prefix operator="typeof"
            argument: Identifier[56,57] name="a"
        elements[4]: BinaryExpression[58,67] operator="==="
          left: AssignmentExpression[59,62] operator="="
            left: Identifier[59,60] name="b"
            right: Literal[61,62] value=1 raw="1"
          right: Literal[66,67] value=1 raw="1"
        elements[5]: BinaryExpression[68,77] operator="==="
          left: BinaryExpression[69,72] operator="|"
            left: Identifier[69,70] name="a"
            right: Literal[71,72] value=1 raw="1"
          right: Literal[76,77] value=2 raw="2"
        elements[6]: BinaryExpression[78,91] operator="==="
          left: TemplateLiteral[78,85]
            quasis[0]: TemplateElement[79,80] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[84,84] value={"raw":"","cooked":""} tail
            expressions: Identifier[82,83] name="b"
          right: TemplateLiteral[88,91]
            quasis: TemplateElement[89,90] value={"raw":"c","cooked":"c"} tail
```

## prints {"mode":"beautify"}: code

```
x =
  [
    +a === 0,
    +a !== -1,
    typeof a === `number`,
    `number` !== typeof a,
    (b = 1) === 1,
    (a | 1) === 2,
    `a${b}` === `c`
  ];
```

## prints {"mode":"minify"}: code

```
x=[+a===0,+a!==-1,typeof a===`number`,`number`!==typeof a,(b=1)===1,(a|1)===2,`a${b}`===`c`];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[+a==0,+a!=-1,typeof a==`number`,`number`!=typeof a,(b=1)==1,(a|1)==2,`a${b}`==`c`];
```

## prints {"mode":"copy"}: code

```
x=[+a===0,+a!==-1,typeof a===`number`,`number`!==typeof a,(b=1)===1,(a|1)===2,`a${b}`===`c`]
```
