## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] {[12,13] [[14,15] ([15,16] name[16,17] )[17,18] =[19,20] num[21,22] ][22,23] :[23,24] name[25,26] }[27,28] )[28,29] {[30,31] }[31,32] function[33,41] name[42,44] ([44,45] [[45,46] {[46,47] [[48,49] ([49,50] name[50,51] )[51,52] =[53,54] num[55,56] ][56,57] :[57,58] name[59,60] }[61,62] ][62,63] ,[63,64] ...[65,68] {[68,69] [[70,71] ([71,72] name[72,73] )[73,74] =[75,76] num[77,78] ][78,79] :[79,80] name[81,82] }[83,84] )[84,85] {[86,87] }[87,88] ([89,90] function[90,98] ([99,100] {[100,101] [[102,103] ([103,104] name[104,105] )[105,106] =[107,108] num[109,110] ][110,111] :[111,112] name[113,114] }[115,116] =[117,118] {[119,120] }[120,121] )[121,122] {[123,124] }[124,125] )[125,126] ;[126,127] ([128,129] {[129,130] name[131,132] ([132,133] {[133,134] [[135,136] ([136,137] name[137,138] )[138,139] =[140,141] num[142,143] ][143,144] :[144,145] name[146,147] }[148,149] )[149,150] {[151,152] }[152,153] }[154,155] )[155,156] ;[156,157] class[158,163] name[164,165] {[166,167] name[168,169] ([169,170] {[170,171] [[172,173] ([173,174] name[174,175] )[175,176] =[177,178] num[179,180] ][180,181] :[181,182] name[183,184] }[185,186] )[186,187] {[188,189] }[189,190] }[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,11] name="f1"
    params: ObjectPattern[12,28]
      properties: Property[14,26] computed kind="init"
        key: AssignmentExpression[15,22] operator="="
          left: Identifier[16,17] name="a"
          right: Literal[21,22] value=1 raw="1"
        value: Identifier[25,26] name="x"
    body: BlockStatement[30,32]
  body[1]: FunctionDeclaration[33,88]
    id: Identifier[42,44] name="f2"
    params[0]: ArrayPattern[45,63]
      elements: ObjectPattern[46,62]
        properties: Property[48,60] computed kind="init"
          key: AssignmentExpression[49,56] operator="="
            left: Identifier[50,51] name="a"
            right: Literal[55,56] value=1 raw="1"
          value: Identifier[59,60] name="x"
    params[1]: RestElement[65,84]
      argument: ObjectPattern[68,84]
        properties: Property[70,82] computed kind="init"
          key: AssignmentExpression[71,78] operator="="
            left: Identifier[72,73] name="a"
            right: Literal[77,78] value=1 raw="1"
          value: Identifier[81,82] name="y"
    body: BlockStatement[86,88]
  body[2]: ExpressionStatement[89,127]
    expression: FunctionExpression[90,125]
      params: AssignmentPattern[100,121]
        left: ObjectPattern[100,116]
          properties: Property[102,114] computed kind="init"
            key: AssignmentExpression[103,110] operator="="
              left: Identifier[104,105] name="a"
              right: Literal[109,110] value=1 raw="1"
            value: Identifier[113,114] name="x"
        right: ObjectExpression[119,121]
      body: BlockStatement[123,125]
  body[3]: ExpressionStatement[128,157]
    expression: ObjectExpression[129,155]
      properties: Property[131,153] method kind="init"
        key: Identifier[131,132] name="m"
        value: FunctionExpression[132,153]
          params: ObjectPattern[133,149]
            properties: Property[135,147] computed kind="init"
              key: AssignmentExpression[136,143] operator="="
                left: Identifier[137,138] name="a"
                right: Literal[142,143] value=1 raw="1"
              value: Identifier[146,147] name="x"
          body: BlockStatement[151,153]
  body[4]: ClassDeclaration[158,192]
    id: Identifier[164,165] name="A"
    body: ClassBody[166,192]
      body: MethodDefinition[168,190] kind="method"
        key: Identifier[168,169] name="m"
        value: FunctionExpression[169,190]
          params: ObjectPattern[170,186]
            properties: Property[172,184] computed kind="init"
              key: AssignmentExpression[173,180] operator="="
                left: Identifier[174,175] name="a"
                right: Literal[179,180] value=1 raw="1"
              value: Identifier[183,184] name="x"
          body: BlockStatement[188,190]
```

## prints {"mode":"beautify"}: code

```
function f1({ [a = 1]: x }) {}
function f2([{ [a = 1]: x }], ...{ [a = 1]: y }) {}
(function ({ [a = 1]: x } = {}) {});
({ m({ [a = 1]: x }) {} });
class A {
  m({ [a = 1]: x }) {}
}
```

## prints {"mode":"minify"}: code

```
function f1({[a=1]:x}){}function f2([{[a=1]:x}],...{[a=1]:y}){}(function({[a=1]:x}={}){});({m({[a=1]:x}){}});class A{m({[a=1]:x}){}}
```

## prints {"mode":"copy"}: code

```
function f1({ [(a) = 1]: x }) {}
function f2([{ [(a) = 1]: x }], ...{ [(a) = 1]: y }) {}
(function ({ [(a) = 1]: x } = {}) {});
({ m({ [(a) = 1]: x }) {} });
class A { m({ [(a) = 1]: x }) {} }

```
