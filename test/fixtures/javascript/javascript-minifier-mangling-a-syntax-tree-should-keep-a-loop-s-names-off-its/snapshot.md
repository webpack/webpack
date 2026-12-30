## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] for[27,30] ([31,32] name[32,35] name[36,37] =[38,39] num[40,41] ;[41,42] name[43,44] </>/<=/>=[45,46] num[47,48] ;[48,49] name[50,51] ++/--[51,53] )[53,54] name[55,56] _=[57,59] name[60,61] ;[61,62] for[63,66] ([67,68] const[68,73] name[74,75] name[76,78] [[79,80] num[80,81] ,[81,82] num[83,84] ][84,85] )[85,86] name[87,88] _=[89,91] name[92,93] ;[93,94] return[95,101] name[102,103] +/-[104,105] name[106,107] }[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[0,109]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,109]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="s"
          init: Literal[24,25] value=0 raw="0"
      body[1]: ForStatement[27,62]
        init: VariableDeclaration[32,41] kind="let"
          declarations: VariableDeclarator[36,41]
            id: Identifier[36,37] name="a"
            init: Literal[40,41] value=0 raw="0"
        test: BinaryExpression[43,48] operator="<"
          left: Identifier[43,44] name="a"
          right: Literal[47,48] value=3 raw="3"
        update: UpdateExpression[50,53] operator="++"
          argument: Identifier[50,51] name="a"
        body: ExpressionStatement[55,62]
          expression: AssignmentExpression[55,61] operator="+="
            left: Identifier[55,56] name="s"
            right: Identifier[60,61] name="a"
      body[2]: ForOfStatement[63,94]
        left: VariableDeclaration[68,75] kind="const"
          declarations: VariableDeclarator[74,75]
            id: Identifier[74,75] name="k"
        right: ArrayExpression[79,85]
          elements[0]: Literal[80,81] value=1 raw="1"
          elements[1]: Literal[83,84] value=2 raw="2"
        body: ExpressionStatement[87,94]
          expression: AssignmentExpression[87,93] operator="+="
            left: Identifier[87,88] name="s"
            right: Identifier[92,93] name="k"
      body[3]: ReturnStatement[95,107]
        argument: BinaryExpression[102,107] operator="+"
          left: Identifier[102,103] name="s"
          right: Identifier[106,107] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var s = 0;
  for (let a = 0; a < 3; a++) s += a;
  for (const k of [1, 2]) s += k;
  return s + a;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var s=0;for(let a=0;a<3;a++)s+=a;for(const k of[1,2])s+=k;return s+a}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(a){var f=0;for(let a=0;a<3;a++)f+=a;for(let a of[1,2])f+=a;return f+a}
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
function f(a){var f=0;for(let o=0;o<3;o++)f+=o;for(let o of[1,2])f+=o;return f+a}
```

## prints {"mode":"minify","compress":{},"mangle":{"safari10":true}}: code

```
function f(a){var f=0;for(let o=0;o<3;o++)f+=o;for(let o of[1,2])f+=o;return f+a}
```

## prints {"mode":"copy"}: code

```
function f(a) { var s = 0; for (let a = 0; a < 3; a++) s += a; for (const k of [1, 2]) s += k; return s + a }
```
