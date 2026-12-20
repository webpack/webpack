## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[13,14] ([14,15] name[15,16] ([16,17] )[17,18] )[18,19] ;[19,20] comment[20,33|22,31|20,22]/* name[33,34] ([34,35] num[35,36] ,[36,37] name[37,38] ([38,39] )[39,40] ,[40,41] name[41,42] ([42,43] )[43,44] )[44,45] ;[45,46] comment[46,59|48,57|46,48]/* new[59,62] name[63,64] ([64,65] name[65,66] ([66,67] )[67,68] )[68,69] ;[69,70] comment[70,83|72,81|70,72]/* name[83,84] ([84,85] {[85,86] name[86,87] :[87,88] name[88,89] ([89,90] )[90,91] }[91,92] .[92,93] name[93,94] )[94,95] ;[95,96] name[96,97] =[97,98] ([98,99] comment[99,112|101,110|99,101]/* name[112,113] ([113,114] name[114,115] ([115,116] )[116,117] ,[117,118] name[118,119] ([119,120] )[120,121] )[121,122] ,[122,123] num[123,124] )[124,125] ;[125,126] name[126,127] =[127,128] void[128,132] comment[133,146|135,144|133,135]/* name[146,147] ([147,148] name[148,149] ([149,150] )[150,151] ,[151,152] name[152,153] ([153,154] )[154,155] )[155,156] ;[156,157] comment[157,170|159,168|157,159]/* name[170,171] .[171,172] name[172,173] ([173,174] name[174,175] ([175,176] )[176,177] ,[177,178] ([178,179] name[179,180] ([180,181] )[181,182] ,[182,183] name[183,184] ([184,185] )[185,186] )[186,187] )[187,188] ;[188,189] comment[189,202|191,200|189,191]/* name[202,203] ([203,204] ...[204,207] name[207,208] ([208,209] )[209,210] )[210,211] ;[211,212] comment[212,225|214,223|212,214]/* name[225,226] ([226,227] name[227,228] ([228,229] )[229,230] )[230,231] ?.[231,233] ([233,234] name[234,235] ([235,236] )[236,237] )[237,238] end=238
```

## parses: tree

```
Program[0,238] sourceType="module"
  body[0]: ExpressionStatement[13,20]
    expression: CallExpression[13,19]
      callee: Identifier[13,14] name="f"
      arguments: CallExpression[15,18]
        callee: Identifier[15,16] name="g"
  body[1]: ExpressionStatement[33,46]
    expression: CallExpression[33,45]
      callee: Identifier[33,34] name="f"
      arguments[0]: Literal[35,36] value=1 raw="1"
      arguments[1]: CallExpression[37,40]
        callee: Identifier[37,38] name="g"
      arguments[2]: CallExpression[41,44]
        callee: Identifier[41,42] name="h"
  body[2]: ExpressionStatement[59,70]
    expression: NewExpression[59,69]
      callee: Identifier[63,64] name="F"
      arguments: CallExpression[65,68]
        callee: Identifier[65,66] name="g"
  body[3]: ExpressionStatement[83,96]
    expression: CallExpression[83,95]
      callee: Identifier[83,84] name="f"
      arguments: MemberExpression[85,94]
        object: ObjectExpression[85,92]
          properties: Property[86,91] kind="init"
            key: Identifier[86,87] name="a"
            value: CallExpression[88,91]
              callee: Identifier[88,89] name="g"
        property: Identifier[93,94] name="b"
  body[4]: ExpressionStatement[96,126]
    expression: AssignmentExpression[96,125] operator="="
      left: Identifier[96,97] name="x"
      right: SequenceExpression[112,124]
        expressions[0]: CallExpression[112,122]
          callee: Identifier[112,113] name="f"
          arguments[0]: CallExpression[114,117]
            callee: Identifier[114,115] name="g"
          arguments[1]: CallExpression[118,121]
            callee: Identifier[118,119] name="h"
        expressions[1]: Literal[123,124] value=1 raw="1"
  body[5]: ExpressionStatement[126,157]
    expression: AssignmentExpression[126,156] operator="="
      left: Identifier[126,127] name="x"
      right: UnaryExpression[128,156] prefix operator="void"
        argument: CallExpression[146,156]
          callee: Identifier[146,147] name="f"
          arguments[0]: CallExpression[148,151]
            callee: Identifier[148,149] name="g"
          arguments[1]: CallExpression[152,155]
            callee: Identifier[152,153] name="h"
  body[6]: ExpressionStatement[170,189]
    expression: CallExpression[170,188]
      callee: MemberExpression[170,173]
        object: Identifier[170,171] name="a"
        property: Identifier[172,173] name="b"
      arguments[0]: CallExpression[174,177]
        callee: Identifier[174,175] name="g"
      arguments[1]: SequenceExpression[179,186]
        expressions[0]: CallExpression[179,182]
          callee: Identifier[179,180] name="h"
        expressions[1]: CallExpression[183,186]
          callee: Identifier[183,184] name="k"
  body[7]: ExpressionStatement[202,212]
    expression: CallExpression[202,211]
      callee: Identifier[202,203] name="f"
      arguments: SpreadElement[204,210]
        argument: CallExpression[207,210]
          callee: Identifier[207,208] name="g"
  body[8]: ExpressionStatement[225,238]
    expression: ChainExpression[225,238]
      expression: CallExpression[225,238] optional
        callee: CallExpression[225,231]
          callee: Identifier[225,226] name="f"
          arguments: CallExpression[227,230]
            callee: Identifier[227,228] name="g"
        arguments: CallExpression[234,237]
          callee: Identifier[234,235] name="h"
```

## prints {"mode":"beautify"}: code

```
f(g());
f(1, g(), h());
new F(g());
f({ a: g() }.b);
x = (f(g(), h()), 1);
x = void f(g(), h());
a.b(g(), (h(), k()));
f(...g());
f(g())?.(h());
```

## prints {"mode":"minify"}: code

```
f(g());f(1,g(),h());new F(g());f({a:g()}.b);x=(f(g(),h()),1);x=void f(g(),h());a.b(g(),(h(),k()));f(...g());f(g())?.(h());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(),g(),h(),g(),f(void g()),x=(g(),h(),1),x=void f(g(),h()),g(),h(),k(),[...g()],f(g())?.(h());
```

## prints {"mode":"copy"}: code

```
/*@__PURE__*/f(g());/*@__PURE__*/f(1,g(),h());/*#__PURE__*/new F(g());/*@__PURE__*/f({a:g()}.b);x=(/*@__PURE__*/f(g(),h()),1);x=void /*@__PURE__*/f(g(),h());/*@__PURE__*/a.b(g(),(h(),k()));/*@__PURE__*/f(...g());/*@__PURE__*/f(g())?.(h())
```
