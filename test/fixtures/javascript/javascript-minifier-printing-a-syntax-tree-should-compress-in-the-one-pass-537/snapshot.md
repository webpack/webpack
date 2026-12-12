## tokenizes: tokens

```
!/~[0,1] ([1,2] name[2,3] ==/!=/===/!==[3,6] name[6,15] )[15,16] ;[16,17] !/~[17,18] ([18,19] typeof[19,25] name[26,27] ([27,28] )[28,29] ==/!=/===/!==[29,32] string[32,43|33,42]="undefined" )[43,44] ;[44,45] name[45,46] ==/!=/===/!==[46,49] void[49,53] num[54,55] ;[55,56] name[56,57] ([57,58] )[58,59] ==/!=/===/!==[59,62] name[62,63] ;[63,64] name[64,65] ==/!=/===/!==[65,68] name[68,69] ([69,70] )[70,71] ;[71,72] name[72,73] ([73,74] name[74,75] ==/!=/===/!==[75,78] name[78,79] ,[79,80] name[80,81] ([81,82] )[82,83] )[83,84] ;[84,85] name[85,86] ([86,87] )[87,88] ,[88,89] name[89,90] ([90,91] )[91,92] ==/!=/===/!==[92,95] name[95,96] ([96,97] )[97,98] ,[98,99] name[99,100] ([100,101] )[101,102] ;[102,103] name[103,104] ==/!=/===/!==[104,106] void[106,110] num[111,112] ;[112,113] ([113,114] {[114,115] }[115,116] )[116,117] .[117,118] name[118,119] ==/!=/===/!==[119,122] name[122,123] ([123,124] )[124,125] ;[125,126] ([126,127] {[127,128] }[128,129] )[129,130] .[130,131] name[131,132] ==/!=/===/!==[132,135] name[135,136] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: UnaryExpression[0,16] prefix operator="!"
      argument: BinaryExpression[2,15] operator="==="
        left: Identifier[2,3] name="x"
        right: Identifier[6,15] name="undefined"
  body[1]: ExpressionStatement[17,45]
    expression: UnaryExpression[17,44] prefix operator="!"
      argument: BinaryExpression[19,43] operator="==="
        left: UnaryExpression[19,29] prefix operator="typeof"
          argument: CallExpression[26,29]
            callee: Identifier[26,27] name="x"
        right: Literal[32,43] value="undefined" raw="\"undefined\""
  body[2]: ExpressionStatement[45,56]
    expression: BinaryExpression[45,55] operator="==="
      left: Identifier[45,46] name="x"
      right: UnaryExpression[49,55] prefix operator="void"
        argument: Literal[54,55] value=0 raw="0"
  body[3]: ExpressionStatement[56,64]
    expression: BinaryExpression[56,63] operator="==="
      left: CallExpression[56,59]
        callee: Identifier[56,57] name="a"
      right: Identifier[62,63] name="b"
  body[4]: ExpressionStatement[64,72]
    expression: BinaryExpression[64,71] operator="==="
      left: Identifier[64,65] name="a"
      right: CallExpression[68,71]
        callee: Identifier[68,69] name="b"
  body[5]: ExpressionStatement[72,85]
    expression: CallExpression[72,84]
      callee: Identifier[72,73] name="f"
      arguments[0]: BinaryExpression[74,79] operator="==="
        left: Identifier[74,75] name="a"
        right: Identifier[78,79] name="b"
      arguments[1]: CallExpression[80,83]
        callee: Identifier[80,81] name="c"
  body[6]: ExpressionStatement[85,103]
    expression: SequenceExpression[85,102]
      expressions[0]: CallExpression[85,88]
        callee: Identifier[85,86] name="g"
      expressions[1]: BinaryExpression[89,98] operator="!=="
        left: CallExpression[89,92]
          callee: Identifier[89,90] name="a"
        right: CallExpression[95,98]
          callee: Identifier[95,96] name="b"
      expressions[2]: CallExpression[99,102]
        callee: Identifier[99,100] name="h"
  body[7]: ExpressionStatement[103,113]
    expression: BinaryExpression[103,112] operator="=="
      left: Identifier[103,104] name="x"
      right: UnaryExpression[106,112] prefix operator="void"
        argument: Literal[111,112] value=0 raw="0"
  body[8]: ExpressionStatement[113,126]
    expression: BinaryExpression[113,125] operator="==="
      left: MemberExpression[113,119]
        object: ObjectExpression[114,116]
        property: Identifier[118,119] name="a"
      right: CallExpression[122,125]
        callee: Identifier[122,123] name="b"
  body[9]: ExpressionStatement[126,136]
    expression: BinaryExpression[126,136] operator="==="
      left: MemberExpression[126,132]
        object: ObjectExpression[127,129]
        property: Identifier[131,132] name="a"
      right: Identifier[135,136] name="b"
```

## prints {"mode":"beautify"}: code

```
!(x === undefined);
!(typeof x() === "undefined");
x === void 0;
a() === b;
a === b();
f(a === b, c());
g(), a() !== b(), h();
x == void 0;
({}).a === b();
({}).a === b;
```

## prints {"mode":"minify"}: code

```
!(x===undefined);!(typeof x()==="undefined");x===void 0;a()===b;a===b();f(a===b,c());g(),a()!==b(),h();x==void 0;({}).a===b();({}).a===b;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x,x(),x,a(),b,a,b(),f(a===b,c()),g(),a(),b(),h(),x,b(),b;
```

## prints {"mode":"copy"}: code

```
!(x===undefined);!(typeof x()==="undefined");x===void 0;a()===b;a===b();f(a===b,c());g(),a()!==b(),h();x==void 0;({}).a===b();({}).a===b
```
