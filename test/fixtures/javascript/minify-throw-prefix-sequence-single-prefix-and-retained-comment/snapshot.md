## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,24] )[24,25] {[25,26] case[26,30] num[31,32] :[32,33] throw[33,38] name[39,43] ;[43,44] default[44,51] :[51,52] name[52,53] ([53,54] )[54,55] }[55,56] throw[56,61] name[62,66] }[66,67] function[67,75] name[76,80] ([80,81] )[81,82] {[82,83] name[83,87] ([87,88] )[88,89] ;[89,90] name[90,95] ([95,96] )[96,97] ;[97,98] comment[98,109|100,107|98,100]/* throw[109,114] name[115,120] ([120,121] )[121,122] }[122,123] name[123,126] .[126,127] name[127,128] =[128,129] name[129,130] ;[130,131] name[131,134] .[134,135] name[135,139] =[139,140] name[140,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,67]
      body[0]: SwitchStatement[13,56]
        discriminant: Identifier[20,24] name="test"
        cases[0]: SwitchCase[26,44]
          test: Literal[31,32] value=1 raw="1"
          consequent: ThrowStatement[33,44]
            argument: Identifier[39,43] name="test"
        cases[1]: SwitchCase[44,55]
          consequent: ExpressionStatement[52,55]
            expression: CallExpression[52,55]
              callee: Identifier[52,53] name="g"
      body[1]: ThrowStatement[56,66]
        argument: Identifier[62,66] name="test"
  body[1]: FunctionDeclaration[67,123]
    id: Identifier[76,80] name="kept"
    body: BlockStatement[82,123]
      body[0]: ExpressionStatement[83,90]
        expression: CallExpression[83,89]
          callee: Identifier[83,87] name="left"
      body[1]: ExpressionStatement[90,98]
        expression: CallExpression[90,97]
          callee: Identifier[90,95] name="right"
      body[2]: ThrowStatement[109,122]
        argument: CallExpression[115,122]
          callee: Identifier[115,120] name="value"
  body[2]: ExpressionStatement[123,131]
    expression: AssignmentExpression[123,130] operator="="
      left: MemberExpression[123,128]
        object: Identifier[123,126] name="out"
        property: Identifier[127,128] name="f"
      right: Identifier[129,130] name="f"
  body[3]: ExpressionStatement[131,145]
    expression: AssignmentExpression[131,144] operator="="
      left: MemberExpression[131,139]
        object: Identifier[131,134] name="out"
        property: Identifier[135,139] name="kept"
      right: Identifier[140,144] name="kept"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (test) {
    case 1:
      throw test;
    default:
      g();
  }
  throw test;
}
function kept() {
  left();
  right();
  throw value();
}
out.f = f;
out.kept = kept;
```

## prints {"mode":"minify"}: code

```
function f(){switch(test){case 1:throw test;default:g()}throw test}function kept(){left();right();throw value()}out.f=f;out.kept=kept;
```

## prints {"mode":"minify","mangle":false,"format":{"comments":true}}: code

```
function f(){test!==1&&g();throw test}function kept(){left();right();/*! KEEP */throw value()}out.f=f,out.kept=kept;
```

## prints {"mode":"copy"}: code

```
function f(){switch(test){case 1:throw test;default:g()}throw test}function kept(){left();right();/*! KEEP */throw value()}out.f=f;out.kept=kept;

```
