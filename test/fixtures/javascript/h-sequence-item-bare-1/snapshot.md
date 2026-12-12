## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] name[11,13] ([14,15] [[15,16] num[16,17] ,[17,18] num[19,20] ][20,21] ,[21,22] [[23,24] num[24,25] ,[25,26] num[27,28] ][28,29] )[29,30] )[30,31] name[32,33] ([33,34] name[34,35] )[35,36] ;[36,37] for[38,41] ([42,43] name[43,46] name[47,48] in[49,51] ([52,53] num[53,54] ,[54,55] name[56,57] )[57,58] )[58,59] name[60,61] ([61,62] name[62,63] )[63,64] ;[64,65] ([66,67] {[67,68] }[68,69] ,[69,70] [[71,72] ][72,73] )[73,74] .[74,75] name[75,78] =[79,80] num[81,82] ;[82,83] ([84,85] {[85,86] }[86,87] ,[87,88] name[89,90] )[90,91] .[91,92] name[92,93] ([93,94] )[94,95] ;[95,96] comment[97,160|99,160|97,99]// ([161,162] num[162,163] ,[163,164] {[165,166] }[166,167] )[167,168] .[168,169] name[169,170] =[171,172] num[173,174] ;[174,175] name[176,177] =[178,179] ([180,181] num[181,182] ,[182,183] name[184,185] ?.[185,187] name[187,188] )[188,189] .[189,190] name[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: ForOfStatement[0,37]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="x"
    right: SequenceExpression[15,29]
      expressions[0]: ArrayExpression[15,21]
        elements[0]: Literal[16,17] value=1 raw="1"
        elements[1]: Literal[19,20] value=2 raw="2"
      expressions[1]: ArrayExpression[23,29]
        elements[0]: Literal[24,25] value=3 raw="3"
        elements[1]: Literal[27,28] value=4 raw="4"
    body: ExpressionStatement[32,37]
      expression: CallExpression[32,36]
        callee: Identifier[32,33] name="f"
        arguments: Identifier[34,35] name="x"
  body[1]: ForInStatement[38,65]
    left: VariableDeclaration[43,48] kind="let"
      declarations: VariableDeclarator[47,48]
        id: Identifier[47,48] name="y"
    right: SequenceExpression[53,57]
      expressions[0]: Literal[53,54] value=1 raw="1"
      expressions[1]: Identifier[56,57] name="o"
    body: ExpressionStatement[60,65]
      expression: CallExpression[60,64]
        callee: Identifier[60,61] name="f"
        arguments: Identifier[62,63] name="y"
  body[2]: ExpressionStatement[66,83]
    expression: AssignmentExpression[66,82] operator="="
      left: MemberExpression[66,78]
        object: SequenceExpression[67,73]
          expressions[0]: ObjectExpression[67,69]
          expressions[1]: ArrayExpression[71,73]
        property: Identifier[75,78] name="foo"
      right: Literal[81,82] value=2 raw="2"
  body[3]: ExpressionStatement[84,96]
    expression: CallExpression[84,95]
      callee: MemberExpression[84,93]
        object: SequenceExpression[85,90]
          expressions[0]: ObjectExpression[85,87]
          expressions[1]: Identifier[89,90] name="a"
        property: Identifier[92,93] name="b"
  body[4]: ExpressionStatement[161,175]
    expression: AssignmentExpression[161,174] operator="="
      left: MemberExpression[161,170]
        object: SequenceExpression[162,167]
          expressions[0]: Literal[162,163] value=1 raw="1"
          expressions[1]: ObjectExpression[165,167]
        property: Identifier[169,170] name="b"
      right: Literal[173,174] value=2 raw="2"
  body[5]: ExpressionStatement[176,192]
    expression: AssignmentExpression[176,191] operator="="
      left: Identifier[176,177] name="z"
      right: MemberExpression[180,191]
        object: SequenceExpression[181,188]
          expressions[0]: Literal[181,182] value=0 raw="0"
          expressions[1]: ChainExpression[184,188]
            expression: MemberExpression[184,188] optional
              object: Identifier[184,185] name="a"
              property: Identifier[187,188] name="b"
        property: Identifier[190,191] name="c"
```

## prints {"mode":"beautify"}: code

```
for (var x of ([1, 2], [3, 4])) f(x);
for (let y in 1, o) f(y);
({}, []).foo = 2;
({}, a).b();
(1, {}).b = 2;
z = (0, a?.b).c;
```

## prints {"mode":"minify"}: code

```
for(var x of([1,2],[3,4]))f(x);for(let y in 1,o)f(y);({},[]).foo=2;({},a).b();(1,{}).b=2;z=(0,a?.b).c;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
for(var x of[3,4])f(x);for(let y in o)f(y);[].foo=2,a.b(),(1,{}).b=2,z=(0,a?.b).c;
```

## prints {"mode":"copy"}: code

```
for (var x of ([1, 2], [3, 4])) f(x);
for (let y in (1, o)) f(y);
({}, []).foo = 2;
({}, a).b();
// An object or a chain read a member of keeps its parentheses.
(1, {}).b = 2;
z = (0, a?.b).c;

```
