## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,18] name[19,20] ;[20,21] return[22,28] delete[29,35] ([36,37] name[37,38] =[39,40] name[41,42] .[42,43] name[43,44] )[44,45] ;[45,46] }[47,48] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] name[64,67] name[68,69] ;[69,70] return[71,77] ([78,79] delete[79,85] ([86,87] name[87,88] =[89,90] name[91,92] .[92,93] name[93,94] )[94,95] )[95,96] .[96,97] name[97,98] ;[98,99] }[100,101] function[102,110] name[111,112] ([112,113] )[113,114] {[115,116] name[117,120] name[121,122] ;[122,123] return[124,130] delete[131,137] ([138,139] name[139,140] =[141,142] num[143,144] )[144,145] ;[145,146] }[147,148] function[149,157] name[158,159] ([159,160] )[160,161] {[162,163] name[164,167] name[168,169] ;[169,170] return[171,177] [[178,179] delete[179,185] ([186,187] name[187,188] =[189,190] name[191,192] .[192,193] name[193,194] )[194,195] ,[195,196] name[197,198] ][198,199] ;[199,200] }[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,48]
      body[0]: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="t"
      body[1]: ReturnStatement[22,46]
        argument: UnaryExpression[29,45] prefix operator="delete"
          argument: AssignmentExpression[37,44] operator="="
            left: Identifier[37,38] name="t"
            right: MemberExpression[41,44]
              object: Identifier[41,42] name="o"
              property: Identifier[43,44] name="f"
  body[1]: FunctionDeclaration[49,101]
    id: Identifier[58,59] name="g"
    body: BlockStatement[62,101]
      body[0]: VariableDeclaration[64,70] kind="let"
        declarations: VariableDeclarator[68,69]
          id: Identifier[68,69] name="t"
      body[1]: ReturnStatement[71,99]
        argument: MemberExpression[78,98]
          object: UnaryExpression[79,95] prefix operator="delete"
            argument: AssignmentExpression[87,94] operator="="
              left: Identifier[87,88] name="t"
              right: MemberExpression[91,94]
                object: Identifier[91,92] name="o"
                property: Identifier[93,94] name="f"
          property: Identifier[97,98] name="x"
  body[2]: FunctionDeclaration[102,148]
    id: Identifier[111,112] name="h"
    body: BlockStatement[115,148]
      body[0]: VariableDeclaration[117,123] kind="let"
        declarations: VariableDeclarator[121,122]
          id: Identifier[121,122] name="t"
      body[1]: ReturnStatement[124,146]
        argument: UnaryExpression[131,145] prefix operator="delete"
          argument: AssignmentExpression[139,144] operator="="
            left: Identifier[139,140] name="t"
            right: Literal[143,144] value=1 raw="1"
  body[3]: FunctionDeclaration[149,202]
    id: Identifier[158,159] name="k"
    body: BlockStatement[162,202]
      body[0]: VariableDeclaration[164,170] kind="let"
        declarations: VariableDeclarator[168,169]
          id: Identifier[168,169] name="t"
      body[1]: ReturnStatement[171,200]
        argument: ArrayExpression[178,199]
          elements[0]: UnaryExpression[179,195] prefix operator="delete"
            argument: AssignmentExpression[187,194] operator="="
              left: Identifier[187,188] name="t"
              right: MemberExpression[191,194]
                object: Identifier[191,192] name="o"
                property: Identifier[193,194] name="f"
          elements[1]: Identifier[197,198] name="t"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let t;
  return delete (t = o.f);
}
function g() {
  let t;
  return (delete (t = o.f)).x;
}
function h() {
  let t;
  return delete (t = 1);
}
function k() {
  let t;
  return [delete (t = o.f), t];
}
```

## prints {"mode":"minify"}: code

```
function f(){let t;return delete(t=o.f)}function g(){let t;return(delete(t=o.f)).x}function h(){let t;return delete(t=1)}function k(){let t;return[delete(t=o.f),t]}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(){return o.f,!0}function g(){return(o.f,!0).x}function h(){return!0}function k(){let t;return[(t=o.f,!0),t]}
```

## prints {"mode":"copy"}: code

```
function f() { let t; return delete (t = o.f); }
function g() { let t; return (delete (t = o.f)).x; }
function h() { let t; return delete (t = 1); }
function k() { let t; return [delete (t = o.f), t]; }

```
