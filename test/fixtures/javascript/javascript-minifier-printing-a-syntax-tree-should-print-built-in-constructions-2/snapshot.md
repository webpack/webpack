## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] +/-[3,4] name[4,5] ==/!=/===/!==[5,8] num[8,9] ,[9,10] name[10,11] ==/!=/===/!==[11,14] num[14,15] ,[15,16] ([16,17] name[17,18] |[18,19] name[19,20] )[20,21] ==/!=/===/!==[21,24] num[24,25] ,[25,26] `[26,27] template[27,28] ${[28,30] name[30,31] }[31,32] template[32,32] `[32,33] ==/!=/===/!==[33,36] name[36,37] ,[37,38] +/-[38,39] name[39,40] ==/!=/===/!==[40,43] +/-[43,44] num[44,45] ,[45,46] ([46,47] name[47,48] _=[48,50] num[50,51] )[51,52] ==/!=/===/!==[52,55] num[55,56] ,[56,57] +/-[57,58] name[58,59] ==/!=/===/!==[59,62] name[62,63] ][63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ExpressionStatement[0,64]
    expression: AssignmentExpression[0,64] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,64]
        elements[0]: BinaryExpression[3,9] operator="==="
          left: UnaryExpression[3,5] prefix operator="-"
            argument: Identifier[4,5] name="a"
          right: Literal[8,9] value=0 raw="0"
        elements[1]: BinaryExpression[10,15] operator="==="
          left: Identifier[10,11] name="a"
          right: Literal[14,15] value=0 raw="0"
        elements[2]: BinaryExpression[16,25] operator="==="
          left: BinaryExpression[17,20] operator="|"
            left: Identifier[17,18] name="a"
            right: Identifier[19,20] name="b"
          right: Literal[24,25] value=2 raw="2"
        elements[3]: BinaryExpression[26,37] operator="==="
          left: TemplateLiteral[26,33]
            quasis[0]: TemplateElement[27,28] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
            expressions: Identifier[30,31] name="b"
          right: Identifier[36,37] name="c"
        elements[4]: BinaryExpression[38,45] operator="==="
          left: UnaryExpression[38,40] prefix operator="-"
            argument: Identifier[39,40] name="a"
          right: UnaryExpression[43,45] prefix operator="-"
            argument: Literal[44,45] value=1 raw="1"
        elements[5]: BinaryExpression[46,56] operator="==="
          left: AssignmentExpression[47,51] operator="+="
            left: Identifier[47,48] name="b"
            right: Literal[50,51] value=1 raw="1"
          right: Literal[55,56] value=1 raw="1"
        elements[6]: BinaryExpression[57,63] operator="==="
          left: UnaryExpression[57,59] prefix operator="+"
            argument: Identifier[58,59] name="a"
          right: Identifier[62,63] name="b"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    -a === 0,
    a === 0,
    (a | b) === 2,
    `a${b}` === c,
    -a === -1,
    (b += 1) === 1,
    +a === b
  ];
```

## prints {"mode":"minify"}: code

```
x=[-a===0,a===0,(a|b)===2,`a${b}`===c,-a===-1,(b+=1)===1,+a===b];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[-a===0,a===0,(a|b)===2,`a${b}`===c,-a===-1,(b+=1)===1,+a===b];
```

## prints {"mode":"copy"}: code

```
x=[-a===0,a===0,(a|b)===2,`a${b}`===c,-a===-1,(b+=1)===1,+a===b]
```
