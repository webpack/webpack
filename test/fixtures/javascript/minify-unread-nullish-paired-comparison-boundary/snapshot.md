## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] function[12,20] name[21,26] ([26,27] name[27,32] )[32,33] {[33,34] var[34,37] name[38,39] ;[39,40] ([40,41] name[41,42] =[42,43] name[43,48] )[48,49] ==/!=/===/!==[49,52] null[52,56] &&[56,58] name[58,59] ==/!=/===/!==[59,62] void[62,66] num[67,68] ||[68,70] name[70,74] .[74,75] name[75,79] ([79,80] string[80,90|81,89]="fallback" )[90,91] ;[91,92] name[92,96] .[96,97] name[97,101] ([101,102] name[102,103] ==/!=/===/!==[103,106] name[106,111] )[111,112] }[112,113] name[113,118] ([118,119] null[119,123] )[123,124] ;[124,125] name[125,130] ([130,131] void[131,135] num[136,137] )[137,138] ;[138,139] name[139,144] ([144,145] num[145,146] )[146,147] ;[147,148] name[148,155] .[155,156] name[156,159] ([159,160] name[160,164] .[164,165] name[165,174] ([174,175] name[175,179] )[179,180] )[180,181] ;[181,182] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: FunctionDeclaration[12,113]
    id: Identifier[21,26] name="check"
    params: Identifier[27,32] name="value"
    body: BlockStatement[33,113]
      body[0]: VariableDeclaration[34,40] kind="var"
        declarations: VariableDeclarator[38,39]
          id: Identifier[38,39] name="a"
      body[1]: ExpressionStatement[40,92]
        expression: LogicalExpression[40,91] operator="||"
          left: LogicalExpression[40,68] operator="&&"
            left: BinaryExpression[40,56] operator="!=="
              left: AssignmentExpression[41,48] operator="="
                left: Identifier[41,42] name="a"
                right: Identifier[43,48] name="value"
              right: Literal[52,56] raw="null"
            right: BinaryExpression[58,68] operator="!=="
              left: Identifier[58,59] name="a"
              right: UnaryExpression[62,68] prefix operator="void"
                argument: Literal[67,68] value=0 raw="0"
          right: CallExpression[70,91]
            callee: MemberExpression[70,79]
              object: Identifier[70,74] name="seen"
              property: Identifier[75,79] name="push"
            arguments: Literal[80,90] value="fallback" raw="\"fallback\""
      body[2]: ExpressionStatement[92,112]
        expression: CallExpression[92,112]
          callee: MemberExpression[92,101]
            object: Identifier[92,96] name="seen"
            property: Identifier[97,101] name="push"
          arguments: BinaryExpression[102,111] operator="==="
            left: Identifier[102,103] name="a"
            right: Identifier[106,111] name="value"
  body[2]: ExpressionStatement[113,125]
    expression: CallExpression[113,124]
      callee: Identifier[113,118] name="check"
      arguments: Literal[119,123] raw="null"
  body[3]: ExpressionStatement[125,139]
    expression: CallExpression[125,138]
      callee: Identifier[125,130] name="check"
      arguments: UnaryExpression[131,137] prefix operator="void"
        argument: Literal[136,137] value=0 raw="0"
  body[4]: ExpressionStatement[139,148]
    expression: CallExpression[139,147]
      callee: Identifier[139,144] name="check"
      arguments: Literal[145,146] value=0 raw="0"
  body[5]: ExpressionStatement[148,182]
    expression: CallExpression[148,181]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments: CallExpression[160,180]
        callee: MemberExpression[160,174]
          object: Identifier[160,164] name="JSON"
          property: Identifier[165,174] name="stringify"
        arguments: Identifier[175,179] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function check(value) {
  var a;
  (a = value) !== null && a !== void 0 || seen.push("fallback");
  seen.push(a === value);
}
check(null);
check(void 0);
check(0);
console.log(JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
var seen=[];function check(value){var a;(a=value)!==null&&a!==void 0||seen.push("fallback");seen.push(a===value)}check(null);check(void 0);check(0);console.log(JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[];function check(value){var a;(a=value)!=null||seen.push(`fallback`),seen.push(a===value)}check(null),check(void 0),check(0),console.log(JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
var seen=[];function check(value){var a;(a=value)!==null&&a!==void 0||seen.push("fallback");seen.push(a===value)}check(null);check(void 0);check(0);console.log(JSON.stringify(seen));

```
