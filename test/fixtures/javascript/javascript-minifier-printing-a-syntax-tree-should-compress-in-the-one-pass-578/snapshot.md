## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] null[16,20] ==/!=/===/!==[20,23] name[23,24] ||[24,26] name[26,27] ==/!=/===/!==[27,30] void[30,34] num[35,36] ?[36,37] name[37,38] :[38,39] name[39,40] ;[40,41] name[41,42] =[42,43] name[43,44] ==/!=/===/!==[44,47] name[47,56] &&[56,58] name[58,59] ==/!=/===/!==[59,62] null[62,66] ?[66,67] name[67,68] :[68,69] name[69,70] ;[70,71] name[71,72] =[72,73] void[73,77] num[78,79] ==/!=/===/!==[79,82] name[82,83] &&[83,85] null[85,89] ==/!=/===/!==[89,92] name[92,93] ?[93,94] name[94,95] .[95,96] name[96,97] :[97,98] void[98,102] num[103,104] ;[104,105] name[105,106] =[106,107] null[107,111] ==/!=/===/!==[111,114] name[114,115] ||[115,117] name[117,126] ==/!=/===/!==[126,129] name[129,130] }[130,131] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: FunctionDeclaration[0,131]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,131]
      body[0]: ExpressionStatement[14,41]
        expression: AssignmentExpression[14,40] operator="="
          left: Identifier[14,15] name="x"
          right: ConditionalExpression[16,40]
            test: LogicalExpression[16,36] operator="||"
              left: BinaryExpression[16,24] operator="==="
                left: Literal[16,20] raw="null"
                right: Identifier[23,24] name="a"
              right: BinaryExpression[26,36] operator="==="
                left: Identifier[26,27] name="a"
                right: UnaryExpression[30,36] prefix operator="void"
                  argument: Literal[35,36] value=0 raw="0"
            consequent: Identifier[37,38] name="b"
            alternate: Identifier[39,40] name="a"
      body[1]: ExpressionStatement[41,71]
        expression: AssignmentExpression[41,70] operator="="
          left: Identifier[41,42] name="x"
          right: ConditionalExpression[43,70]
            test: LogicalExpression[43,66] operator="&&"
              left: BinaryExpression[43,56] operator="!=="
                left: Identifier[43,44] name="a"
                right: Identifier[47,56] name="undefined"
              right: BinaryExpression[58,66] operator="!=="
                left: Identifier[58,59] name="a"
                right: Literal[62,66] raw="null"
            consequent: Identifier[67,68] name="a"
            alternate: Identifier[69,70] name="b"
      body[2]: ExpressionStatement[71,105]
        expression: AssignmentExpression[71,104] operator="="
          left: Identifier[71,72] name="x"
          right: ConditionalExpression[73,104]
            test: LogicalExpression[73,93] operator="&&"
              left: BinaryExpression[73,83] operator="!=="
                left: UnaryExpression[73,79] prefix operator="void"
                  argument: Literal[78,79] value=0 raw="0"
                right: Identifier[82,83] name="a"
              right: BinaryExpression[85,93] operator="!=="
                left: Literal[85,89] raw="null"
                right: Identifier[92,93] name="a"
            consequent: MemberExpression[94,97]
              object: Identifier[94,95] name="a"
              property: Identifier[96,97] name="b"
            alternate: UnaryExpression[98,104] prefix operator="void"
              argument: Literal[103,104] value=0 raw="0"
      body[3]: ExpressionStatement[105,130]
        expression: AssignmentExpression[105,130] operator="="
          left: Identifier[105,106] name="x"
          right: LogicalExpression[107,130] operator="||"
            left: BinaryExpression[107,115] operator="==="
              left: Literal[107,111] raw="null"
              right: Identifier[114,115] name="a"
            right: BinaryExpression[117,130] operator="==="
              left: Identifier[117,126] name="undefined"
              right: Identifier[129,130] name="a"
```

## prints {"mode":"beautify"}: code

```
function k(a) {
  x = null === a || a === void 0 ? b : a;
  x = a !== undefined && a !== null ? a : b;
  x = void 0 !== a && null !== a ? a.b : void 0;
  x = null === a || undefined === a;
}
```

## prints {"mode":"minify"}: code

```
function k(a){x=null===a||a===void 0?b:a;x=a!==undefined&&a!==null?a:b;x=void 0!==a&&null!==a?a.b:void 0;x=null===a||undefined===a}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function k(a){x=a??b,x=a??b,x=a?.b,x=a==null}
```

## prints {"mode":"copy"}: code

```
function k(a){x=null===a||a===void 0?b:a;x=a!==undefined&&a!==null?a:b;x=void 0!==a&&null!==a?a.b:void 0;x=null===a||undefined===a}
```
