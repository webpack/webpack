## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] ([5,6] name[6,7] )[7,8] =[9,10] num[11,12] )[12,13] =>[14,16] {[17,18] }[18,19] ;[19,20] ([21,22] {[22,23] name[24,25] =[26,27] {[28,29] name[30,31] :[31,32] ([33,34] name[34,35] )[35,36] }[37,38] =[39,40] num[41,42] }[43,44] )[44,45] =>[46,48] {[49,50] }[50,51] ;[51,52] ([53,54] {[54,55] [[56,57] ([57,58] name[58,59] )[59,60] =[61,62] num[63,64] ][64,65] :[65,66] name[67,68] }[69,70] )[70,71] =>[72,74] {[75,76] }[76,77] ;[77,78] function[79,87] name[88,89] ([89,90] {[90,91] name[92,93] =[94,95] {[96,97] name[98,99] :[99,100] ([101,102] name[102,103] )[103,104] }[105,106] =[107,108] num[109,110] }[111,112] )[112,113] {[114,115] }[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ArrowFunctionExpression[0,19]
      params: AssignmentPattern[1,12]
        left: Identifier[1,2] name="x"
        right: AssignmentExpression[5,12] operator="="
          left: Identifier[6,7] name="a"
          right: Literal[11,12] value=1 raw="1"
      body: BlockStatement[17,19]
  body[1]: ExpressionStatement[21,52]
    expression: ArrowFunctionExpression[21,51]
      params: ObjectPattern[22,44]
        properties: Property[24,42] shorthand kind="init"
          key: Identifier[24,25] name="x"
          value: AssignmentPattern[24,42]
            left: Identifier[24,25] name="x"
            right: AssignmentExpression[28,42] operator="="
              left: ObjectPattern[28,38]
                properties: Property[30,36] kind="init"
                  key: Identifier[30,31] name="y"
                  value: Identifier[34,35] name="a"
              right: Literal[41,42] value=1 raw="1"
      body: BlockStatement[49,51]
  body[2]: ExpressionStatement[53,78]
    expression: ArrowFunctionExpression[53,77]
      params: ObjectPattern[54,70]
        properties: Property[56,68] computed kind="init"
          key: AssignmentExpression[57,64] operator="="
            left: Identifier[58,59] name="a"
            right: Literal[63,64] value=1 raw="1"
          value: Identifier[67,68] name="x"
      body: BlockStatement[75,77]
  body[3]: FunctionDeclaration[79,116]
    id: Identifier[88,89] name="f"
    params: ObjectPattern[90,112]
      properties: Property[92,110] shorthand kind="init"
        key: Identifier[92,93] name="x"
        value: AssignmentPattern[92,110]
          left: Identifier[92,93] name="x"
          right: AssignmentExpression[96,110] operator="="
            left: ObjectPattern[96,106]
              properties: Property[98,104] kind="init"
                key: Identifier[98,99] name="y"
                value: Identifier[102,103] name="a"
            right: Literal[109,110] value=1 raw="1"
    body: BlockStatement[114,116]
```

## prints {"mode":"beautify"}: code

```
(x = (a = 1)) => {};
({ x = ({ y: a } = 1) }) => {};
({ [a = 1]: x }) => {};
function f({ x = ({ y: a } = 1) }) {}
```

## prints {"mode":"minify"}: code

```
(x=(a=1))=>{};({x=({y:a}=1)})=>{};({[a=1]:x})=>{};function f({x=({y:a}=1)}){}
```

## prints {"mode":"copy"}: code

```
(x = (a) = 1) => {};
({ x = { y: (a) } = 1 }) => {};
({ [(a) = 1]: x }) => {};
function f({ x = { y: (a) } = 1 }) {}

```
