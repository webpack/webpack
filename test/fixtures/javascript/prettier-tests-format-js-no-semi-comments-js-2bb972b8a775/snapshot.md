## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] new[12,15] name[16,21] ([21,22] name[22,30] .[30,31] name[31,41] )[41,42] ;[42,43] comment[44,54|46,54|44,46]// [[55,56] ][56,57] .[57,58] name[58,66] =[67,68] name[69,77] name[79,80] ;[80,81] comment[83,96|85,94|83,85]/* [[97,98] ][98,99] .[99,100] name[100,108] =[109,110] name[111,119] name[121,122] ;[122,123] [[125,126] ][126,127] .[127,128] name[128,136] =[137,138] name[139,147] ;[147,148] comment[149,162|151,160|149,151]/* {[165,166] name[169,172] name[173,176] comment[180,190|182,190|180,182]// ;[193,194] [[194,195] name[195,198] ][198,199] =[200,201] [[202,203] num[203,204] ][204,205] }[206,207] {[209,210] name[213,216] name[217,220] =[221,222] num[223,225] comment[229,239|231,239|229,231]// ;[242,243] [[243,244] name[244,247] ][247,248] =[249,250] [[251,252] num[252,253] ][253,254] }[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="let"
    declarations: VariableDeclarator[4,42]
      id: Identifier[4,9] name="error"
      init: NewExpression[12,42]
        callee: Identifier[16,21] name="Error"
        arguments: MemberExpression[22,41]
          object: Identifier[22,30] name="response"
          property: Identifier[31,41] name="statusText"
  body[1]: ExpressionStatement[55,77]
    expression: AssignmentExpression[55,77] operator="="
      left: MemberExpression[55,66]
        object: ArrayExpression[55,57]
        property: Identifier[58,66] name="response"
      right: Identifier[69,77] name="response"
  body[2]: ExpressionStatement[79,81]
    expression: Identifier[79,80] name="x"
  body[3]: ExpressionStatement[97,119]
    expression: AssignmentExpression[97,119] operator="="
      left: MemberExpression[97,108]
        object: ArrayExpression[97,99]
        property: Identifier[100,108] name="response"
      right: Identifier[111,119] name="response"
  body[4]: ExpressionStatement[121,123]
    expression: Identifier[121,122] name="x"
  body[5]: ExpressionStatement[125,148]
    expression: AssignmentExpression[125,147] operator="="
      left: MemberExpression[125,136]
        object: ArrayExpression[125,127]
        property: Identifier[128,136] name="response"
      right: Identifier[139,147] name="response"
  body[6]: BlockStatement[165,207]
    body[0]: VariableDeclaration[169,194] kind="let"
      declarations: VariableDeclarator[173,176]
        id: Identifier[173,176] name="foo"
    body[1]: ExpressionStatement[194,205]
      expression: AssignmentExpression[194,205] operator="="
        left: ArrayPattern[194,199]
          elements: Identifier[195,198] name="foo"
        right: ArrayExpression[202,205]
          elements: Literal[203,204] value=1 raw="1"
  body[7]: BlockStatement[209,256]
    body[0]: VariableDeclaration[213,243] kind="let"
      declarations: VariableDeclarator[217,225]
        id: Identifier[217,220] name="foo"
        init: Literal[223,225] value=42 raw="42"
    body[1]: ExpressionStatement[243,254]
      expression: AssignmentExpression[243,254] operator="="
        left: ArrayPattern[243,248]
          elements: Identifier[244,247] name="foo"
        right: ArrayExpression[251,254]
          elements: Literal[252,253] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let error = new Error(response.statusText);
[].response = response;

x;
[].response = response;

x;

[].response = response;
{
  let foo;
  [foo] = [1];
}

{
  let foo = 42;
  [foo] = [1];
}
```

## prints {"mode":"minify"}: code

```
let error=new Error(response.statusText);[].response=response;x;[].response=response;x;[].response=response;{let foo;[foo]=[1]}{let foo=42;[foo]=[1]}
```

## prints {"mode":"copy"}: code

```
let error = new Error(response.statusText);
// comment
[].response = response

x;

/* comment */ [].response = response

x;

[].response = response; /* comment */


{
  let foo

  // comment
  ;[foo] = [1]
}

{
  let foo = 42

  // comment
  ;[foo] = [1]
}

```
