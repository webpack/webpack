## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] }[21,22] var[22,25] name[26,27] =[27,28] name[28,35] .[35,36] name[36,39] ;[39,40] name[40,41] ([41,42] [[42,43] ][43,44] [[44,45] +/-[45,46] num[46,47] ][47,48] ,[48,49] void[49,53] num[54,55] ,[55,56] void[56,60] num[61,62] ,[62,63] void[63,67] num[68,69] ,[69,70] string[70,73|71,72]="b" ,[73,74] void[74,78] num[79,80] )[80,81] ,[81,82] name[82,83] ([83,84] [[84,85] name[85,86] ([86,87] )[87,88] ,[88,89] num[89,90] ][90,91] [[91,92] string[92,96|93,95]="01" ][96,97] ,[97,98] string[98,102|99,101]="ab" .[102,103] name[103,104] ,[104,105] [[105,106] num[106,107] ,[107,108] num[108,109] ][109,110] .[110,111] name[111,114] ,[114,115] [[115,116] num[116,117] ,[117,118] num[118,119] ][119,120] [[120,121] name[121,124] ][124,125] ,[125,126] num[126,127] )[127,128] ;[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: Literal[20,21] value=1 raw="1"
  body[1]: VariableDeclaration[22,40] kind="var"
    declarations: VariableDeclarator[26,39]
      id: Identifier[26,27] name="f"
      init: MemberExpression[28,39]
        object: Identifier[28,35] name="console"
        property: Identifier[36,39] name="log"
  body[2]: ExpressionStatement[40,129]
    expression: SequenceExpression[40,128]
      expressions[0]: CallExpression[40,81]
        callee: Identifier[40,41] name="f"
        arguments[0]: MemberExpression[42,48] computed
          object: ArrayExpression[42,44]
          property: UnaryExpression[45,47] prefix operator="-"
            argument: Literal[46,47] value=1 raw="1"
        arguments[1]: UnaryExpression[49,55] prefix operator="void"
          argument: Literal[54,55] value=0 raw="0"
        arguments[2]: UnaryExpression[56,62] prefix operator="void"
          argument: Literal[61,62] value=0 raw="0"
        arguments[3]: UnaryExpression[63,69] prefix operator="void"
          argument: Literal[68,69] value=0 raw="0"
        arguments[4]: Literal[70,73] value="b" raw="\"b\""
        arguments[5]: UnaryExpression[74,80] prefix operator="void"
          argument: Literal[79,80] value=0 raw="0"
      expressions[1]: CallExpression[82,128]
        callee: Identifier[82,83] name="f"
        arguments[0]: MemberExpression[84,97] computed
          object: ArrayExpression[84,91]
            elements[0]: CallExpression[85,88]
              callee: Identifier[85,86] name="g"
            elements[1]: Literal[89,90] value=1 raw="1"
          property: Literal[92,96] value="01" raw="\"01\""
        arguments[1]: MemberExpression[98,104]
          object: Literal[98,102] value="ab" raw="\"ab\""
          property: Identifier[103,104] name="x"
        arguments[2]: MemberExpression[105,114]
          object: ArrayExpression[105,110]
            elements[0]: Literal[106,107] value=1 raw="1"
            elements[1]: Literal[108,109] value=2 raw="2"
          property: Identifier[111,114] name="foo"
        arguments[3]: MemberExpression[115,125] computed
          object: ArrayExpression[115,120]
            elements[0]: Literal[116,117] value=1 raw="1"
            elements[1]: Literal[118,119] value=2 raw="2"
          property: Identifier[121,124] name="NaN"
        arguments[4]: Literal[126,127] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function g() {
  return 1;
}
var f = console.log;
f([][-1], void 0, void 0, void 0, "b", void 0),
f([g(), 1]["01"], "ab".x, [1, 2].foo, [1, 2][NaN], 2);
```

## prints {"mode":"minify"}: code

```
function g(){return 1}var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f([g(),1]["01"],"ab".x,[1,2].foo,[1,2][NaN],2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return 1}var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f(void g(),"ab".x,void 0,void 0,2);
```

## prints {"mode":"copy"}: code

```
function g(){return 1}var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f([g(),1]["01"],"ab".x,[1,2].foo,[1,2][NaN],2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
var o=console.log;o([][-1],void 0,void 0,void 0,"b",void 0),o(void 0,"ab".x,void 0,void 0,2);
```
