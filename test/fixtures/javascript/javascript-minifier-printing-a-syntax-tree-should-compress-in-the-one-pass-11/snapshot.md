## tokenizes: tokens

```
name[0,1] ([1,2] true[2,6] ,[6,7] false[8,13] )[13,14] ;[14,15] name[16,17] =[18,19] true[20,24] .[24,25] name[25,33] ([33,34] )[34,35] ;[35,36] name[37,38] =[39,40] true[41,45] **[46,48] name[49,50] ;[50,51] name[52,53] =[54,55] name[56,57] **[58,60] true[61,65] ;[65,66] name[67,68] =[69,70] {[71,72] name[73,74] :[74,75] false[76,81] }[82,83] ;[83,84] name[85,86] =[87,88] typeof[89,95] true[96,100] ;[100,101] new[102,105] true[106,110] ;[110,111] true[112,116] `[116,117] template[117,118] `[118,119] ;[119,120] name[121,122] =[123,124] name[125,126] ([126,127] true[127,131] )[131,132] ([132,133] false[133,138] )[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,1] name="f"
      arguments[0]: Literal[2,6] value=true raw="true"
      arguments[1]: Literal[8,13] value=false raw="false"
  body[1]: ExpressionStatement[16,36]
    expression: AssignmentExpression[16,35] operator="="
      left: Identifier[16,17] name="x"
      right: CallExpression[20,35]
        callee: MemberExpression[20,33]
          object: Literal[20,24] value=true raw="true"
          property: Identifier[25,33] name="toString"
  body[2]: ExpressionStatement[37,51]
    expression: AssignmentExpression[37,50] operator="="
      left: Identifier[37,38] name="y"
      right: BinaryExpression[41,50] operator="**"
        left: Literal[41,45] value=true raw="true"
        right: Identifier[49,50] name="b"
  body[3]: ExpressionStatement[52,66]
    expression: AssignmentExpression[52,65] operator="="
      left: Identifier[52,53] name="z"
      right: BinaryExpression[56,65] operator="**"
        left: Identifier[56,57] name="b"
        right: Literal[61,65] value=true raw="true"
  body[4]: ExpressionStatement[67,84]
    expression: AssignmentExpression[67,83] operator="="
      left: Identifier[67,68] name="w"
      right: ObjectExpression[71,83]
        properties: Property[73,81] kind="init"
          key: Identifier[73,74] name="a"
          value: Literal[76,81] value=false raw="false"
  body[5]: ExpressionStatement[85,101]
    expression: AssignmentExpression[85,100] operator="="
      left: Identifier[85,86] name="t"
      right: UnaryExpression[89,100] prefix operator="typeof"
        argument: Literal[96,100] value=true raw="true"
  body[6]: ExpressionStatement[102,111]
    expression: NewExpression[102,110]
      callee: Literal[106,110] value=true raw="true"
  body[7]: ExpressionStatement[112,120]
    expression: TaggedTemplateExpression[112,119]
      tag: Literal[112,116] value=true raw="true"
      quasi: TemplateLiteral[116,119]
        quasis: TemplateElement[117,118] value={"raw":"x","cooked":"x"} tail
  body[8]: ExpressionStatement[121,139]
    expression: AssignmentExpression[121,139] operator="="
      left: Identifier[121,122] name="v"
      right: CallExpression[125,139]
        callee: CallExpression[125,132]
          callee: Identifier[125,126] name="a"
          arguments: Literal[127,131] value=true raw="true"
        arguments: Literal[133,138] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
f(true, false);
x = true.toString();
y = true ** b;
z = b ** true;
w = { a: false };
t = typeof true;
new true();
true`x`;
v = a(true)(false);
```

## prints {"mode":"minify"}: code

```
f(true,false);x=true.toString();y=true**b;z=b**true;w={a:false};t=typeof true;new true;true`x`;v=a(true)(false);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(!0,!1),x="true",y=true**b,z=b**!0,w={a:!1},t=typeof!0,new(!0),true`x`,v=a(!0)(!1);
```

## prints {"mode":"copy"}: code

```
f(true, false); x = true.toString(); y = true ** b; z = b ** true; w = { a: false }; t = typeof true; new true; true`x`; v = a(true)(false)
```
