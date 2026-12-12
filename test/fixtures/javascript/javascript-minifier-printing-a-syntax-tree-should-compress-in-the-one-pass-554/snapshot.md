## tokenizes: tokens

```
if[0,2] ([2,3] void[3,7] num[8,9] )[9,10] name[10,11] ([11,12] )[12,13] ;[13,14] while[14,19] ([19,20] void[20,24] num[25,26] )[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] for[31,34] ([34,35] ;[35,36] name[36,45] ;[45,46] )[46,47] name[47,48] ([48,49] )[49,50] ;[50,51] name[51,52] :[52,53] for[53,56] ([56,57] ;[57,58] !/~[58,59] num[59,60] ;[60,61] )[61,62] ;[62,63] name[63,64] :[64,65] name[65,66] :[66,67] while[67,72] ([72,73] void[73,77] num[78,79] )[79,80] name[80,81] ([81,82] )[82,83] ;[83,84] if[84,86] ([86,87] void[87,91] num[92,93] )[93,94] var[94,97] name[98,99] ;[99,100] function[100,108] name[109,110] ([110,111] name[111,120] )[120,121] {[121,122] if[122,124] ([124,125] name[125,134] )[134,135] name[135,136] ([136,137] )[137,138] }[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: IfStatement[0,14]
    test: UnaryExpression[3,9] prefix operator="void"
      argument: Literal[8,9] value=0 raw="0"
    consequent: ExpressionStatement[10,14]
      expression: CallExpression[10,13]
        callee: Identifier[10,11] name="f"
  body[1]: WhileStatement[14,31]
    test: UnaryExpression[20,26] prefix operator="void"
      argument: Literal[25,26] value=0 raw="0"
    body: ExpressionStatement[27,31]
      expression: CallExpression[27,30]
        callee: Identifier[27,28] name="g"
  body[2]: ForStatement[31,51]
    test: Identifier[36,45] name="undefined"
    body: ExpressionStatement[47,51]
      expression: CallExpression[47,50]
        callee: Identifier[47,48] name="h"
  body[3]: LabeledStatement[51,63]
    label: Identifier[51,52] name="l"
    body: ForStatement[53,63]
      test: UnaryExpression[58,60] prefix operator="!"
        argument: Literal[59,60] value=1 raw="1"
      body: EmptyStatement[62,63]
  body[4]: LabeledStatement[63,84]
    label: Identifier[63,64] name="a"
    body: LabeledStatement[65,84]
      label: Identifier[65,66] name="b"
      body: WhileStatement[67,84]
        test: UnaryExpression[73,79] prefix operator="void"
          argument: Literal[78,79] value=0 raw="0"
        body: ExpressionStatement[80,84]
          expression: CallExpression[80,83]
            callee: Identifier[80,81] name="f"
  body[5]: IfStatement[84,100]
    test: UnaryExpression[87,93] prefix operator="void"
      argument: Literal[92,93] value=0 raw="0"
    consequent: VariableDeclaration[94,100] kind="var"
      declarations: VariableDeclarator[98,99]
        id: Identifier[98,99] name="q"
  body[6]: FunctionDeclaration[100,139]
    id: Identifier[109,110] name="k"
    params: Identifier[111,120] name="undefined"
    body: BlockStatement[121,139]
      body: IfStatement[122,138]
        test: Identifier[125,134] name="undefined"
        consequent: ExpressionStatement[135,138]
          expression: CallExpression[135,138]
            callee: Identifier[135,136] name="g"
```

## prints {"mode":"beautify"}: code

```
if (void 0) f();
while (void 0) g();
for (;undefined;) h();
l: for (;!1;) ;
a: b: while (void 0) f();
if (void 0) var q;
function k(undefined) {
  if (undefined) g();
}
```

## prints {"mode":"minify"}: code

```
if(void 0)f();while(void 0)g();for(;undefined;)h();l:for(;!1;);a:b:while(void 0)f();if(void 0)var q;function k(undefined){if(undefined)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var q;function k(undefined){undefined&&g()}
```

## prints {"mode":"copy"}: code

```
if(void 0)f();while(void 0)g();for(;undefined;)h();l:for(;!1;);a:b:while(void 0)f();if(void 0)var q;function k(undefined){if(undefined)g()}
```
