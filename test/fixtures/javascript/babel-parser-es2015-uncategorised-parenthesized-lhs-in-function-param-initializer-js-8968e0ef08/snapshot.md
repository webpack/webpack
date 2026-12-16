## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] =[14,15] ([16,17] name[17,18] )[18,19] =[20,21] num[22,23] )[23,24] {[25,26] }[26,27] function[28,36] name[37,39] ([39,40] name[40,41] =[42,43] [[44,45] ([45,46] name[46,47] )[47,48] ][48,49] =[50,51] num[52,53] ,[53,54] name[55,56] =[57,58] {[59,60] name[61,62] :[62,63] ([64,65] name[65,66] )[66,67] }[68,69] =[70,71] num[72,73] )[73,74] {[75,76] }[76,77] function[78,86] name[87,89] ([89,90] [[90,91] name[91,92] =[93,94] ([95,96] name[96,97] )[97,98] =[99,100] num[101,102] ][102,103] ,[103,104] {[105,106] name[107,108] =[109,110] ([111,112] name[112,113] )[113,114] =[115,116] num[117,118] }[119,120] ,[120,121] ...[122,125] [[125,126] name[126,127] =[128,129] ([130,131] name[131,132] )[132,133] =[134,135] num[136,137] ][137,138] )[138,139] {[140,141] }[141,142] ([143,144] function[144,152] ([153,154] name[154,155] =[156,157] name[158,159] ([159,160] ([160,161] name[161,162] )[162,163] =[164,165] num[166,167] )[167,168] )[168,169] {[170,171] }[171,172] )[172,173] ;[173,174] ([175,176] {[176,177] name[178,179] ([179,180] name[180,181] =[182,183] ([184,185] name[185,186] )[186,187] =[188,189] num[190,191] )[191,192] {[193,194] }[194,195] }[196,197] )[197,198] ;[198,199] class[200,205] name[206,207] {[208,209] name[210,211] ([211,212] name[212,213] =[214,215] ([216,217] name[217,218] )[218,219] =[220,221] num[222,223] )[223,224] {[225,226] }[226,227] }[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,11] name="f1"
    params: AssignmentPattern[12,23]
      left: Identifier[12,13] name="x"
      right: AssignmentExpression[16,23] operator="="
        left: Identifier[17,18] name="a"
        right: Literal[22,23] value=1 raw="1"
    body: BlockStatement[25,27]
  body[1]: FunctionDeclaration[28,77]
    id: Identifier[37,39] name="f2"
    params[0]: AssignmentPattern[40,53]
      left: Identifier[40,41] name="x"
      right: AssignmentExpression[44,53] operator="="
        left: ArrayPattern[44,49]
          elements: Identifier[46,47] name="a"
        right: Literal[52,53] value=1 raw="1"
    params[1]: AssignmentPattern[55,73]
      left: Identifier[55,56] name="y"
      right: AssignmentExpression[59,73] operator="="
        left: ObjectPattern[59,69]
          properties: Property[61,67] kind="init"
            key: Identifier[61,62] name="b"
            value: Identifier[65,66] name="a"
        right: Literal[72,73] value=1 raw="1"
    body: BlockStatement[75,77]
  body[2]: FunctionDeclaration[78,142]
    id: Identifier[87,89] name="f3"
    params[0]: ArrayPattern[90,103]
      elements: AssignmentPattern[91,102]
        left: Identifier[91,92] name="x"
        right: AssignmentExpression[95,102] operator="="
          left: Identifier[96,97] name="a"
          right: Literal[101,102] value=1 raw="1"
    params[1]: ObjectPattern[105,120]
      properties: Property[107,118] shorthand kind="init"
        key: Identifier[107,108] name="y"
        value: AssignmentPattern[107,118]
          left: Identifier[107,108] name="y"
          right: AssignmentExpression[111,118] operator="="
            left: Identifier[112,113] name="a"
            right: Literal[117,118] value=1 raw="1"
    params[2]: RestElement[122,138]
      argument: ArrayPattern[125,138]
        elements: AssignmentPattern[126,137]
          left: Identifier[126,127] name="z"
          right: AssignmentExpression[130,137] operator="="
            left: Identifier[131,132] name="a"
            right: Literal[136,137] value=1 raw="1"
    body: BlockStatement[140,142]
  body[3]: ExpressionStatement[143,174]
    expression: FunctionExpression[144,172]
      params: AssignmentPattern[154,168]
        left: Identifier[154,155] name="x"
        right: CallExpression[158,168]
          callee: Identifier[158,159] name="f"
          arguments: AssignmentExpression[160,167] operator="="
            left: Identifier[161,162] name="a"
            right: Literal[166,167] value=1 raw="1"
      body: BlockStatement[170,172]
  body[4]: ExpressionStatement[175,199]
    expression: ObjectExpression[176,197]
      properties: Property[178,195] method kind="init"
        key: Identifier[178,179] name="m"
        value: FunctionExpression[179,195]
          params: AssignmentPattern[180,191]
            left: Identifier[180,181] name="x"
            right: AssignmentExpression[184,191] operator="="
              left: Identifier[185,186] name="a"
              right: Literal[190,191] value=1 raw="1"
          body: BlockStatement[193,195]
  body[5]: ClassDeclaration[200,229]
    id: Identifier[206,207] name="A"
    body: ClassBody[208,229]
      body: MethodDefinition[210,227] kind="method"
        key: Identifier[210,211] name="m"
        value: FunctionExpression[211,227]
          params: AssignmentPattern[212,223]
            left: Identifier[212,213] name="x"
            right: AssignmentExpression[216,223] operator="="
              left: Identifier[217,218] name="a"
              right: Literal[222,223] value=1 raw="1"
          body: BlockStatement[225,227]
```

## prints {"mode":"beautify"}: code

```
function f1(x = (a = 1)) {}
function f2(x = ([a] = 1), y = ({ b: a } = 1)) {}
function f3([x = (a = 1)], { y = a = 1 }, ...[z = (a = 1)]) {}
(function (x = f(a = 1)) {});
({ m(x = (a = 1)) {} });
class A {
  m(x = (a = 1)) {}
}
```

## prints {"mode":"minify"}: code

```
function f1(x=(a=1)){}function f2(x=([a]=1),y=({b:a}=1)){}function f3([x=(a=1)],{y=a=1},...[z=(a=1)]){}(function(x=f(a=1)){});({m(x=(a=1)){}});class A{m(x=(a=1)){}}
```

## prints {"mode":"copy"}: code

```
function f1(x = (a) = 1) {}
function f2(x = [(a)] = 1, y = { b: (a) } = 1) {}
function f3([x = (a) = 1], { y = (a) = 1 }, ...[z = (a) = 1]) {}
(function (x = f((a) = 1)) {});
({ m(x = (a) = 1) {} });
class A { m(x = (a) = 1) {} }

```
