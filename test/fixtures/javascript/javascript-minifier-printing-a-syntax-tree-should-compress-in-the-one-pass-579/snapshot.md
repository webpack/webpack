## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] =[17,18] name[18,19] ==/!=/===/!==[19,22] null[22,26] ||[26,28] name[28,29] ==/!=/===/!==[29,32] void[32,36] num[37,38] ?[38,39] name[39,40] :[40,41] name[41,42] ;[42,43] name[43,44] =[44,45] name[45,46] ==/!=/===/!==[46,49] void[49,53] num[54,55] &&[55,57] name[57,58] ==/!=/===/!==[58,61] null[61,65] ?[65,66] name[66,67] :[67,68] name[68,69] ;[69,70] name[70,71] =[71,72] name[72,73] ==/!=/===/!==[73,76] null[76,80] ||[80,82] name[82,83] ==/!=/===/!==[83,86] null[86,90] }[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: FunctionDeclaration[0,91]
    id: Identifier[9,10] name="k"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,91]
      body[0]: ExpressionStatement[16,43]
        expression: AssignmentExpression[16,42] operator="="
          left: Identifier[16,17] name="x"
          right: ConditionalExpression[18,42]
            test: LogicalExpression[18,38] operator="||"
              left: BinaryExpression[18,26] operator="==="
                left: Identifier[18,19] name="a"
                right: Literal[22,26] raw="null"
              right: BinaryExpression[28,38] operator="==="
                left: Identifier[28,29] name="c"
                right: UnaryExpression[32,38] prefix operator="void"
                  argument: Literal[37,38] value=0 raw="0"
            consequent: Identifier[39,40] name="b"
            alternate: Identifier[41,42] name="a"
      body[1]: ExpressionStatement[43,70]
        expression: AssignmentExpression[43,69] operator="="
          left: Identifier[43,44] name="x"
          right: ConditionalExpression[45,69]
            test: LogicalExpression[45,65] operator="&&"
              left: BinaryExpression[45,55] operator="!=="
                left: Identifier[45,46] name="a"
                right: UnaryExpression[49,55] prefix operator="void"
                  argument: Literal[54,55] value=0 raw="0"
              right: BinaryExpression[57,65] operator="!=="
                left: Identifier[57,58] name="a"
                right: Literal[61,65] raw="null"
            consequent: Identifier[66,67] name="b"
            alternate: Identifier[68,69] name="a"
      body[2]: ExpressionStatement[70,90]
        expression: AssignmentExpression[70,90] operator="="
          left: Identifier[70,71] name="x"
          right: LogicalExpression[72,90] operator="||"
            left: BinaryExpression[72,80] operator="==="
              left: Identifier[72,73] name="a"
              right: Literal[76,80] raw="null"
            right: BinaryExpression[82,90] operator="==="
              left: Identifier[82,83] name="a"
              right: Literal[86,90] raw="null"
```

## prints {"mode":"beautify"}: code

```
function k(a, c) {
  x = a === null || c === void 0 ? b : a;
  x = a !== void 0 && a !== null ? b : a;
  x = a === null || a === null;
}
```

## prints {"mode":"minify"}: code

```
function k(a,c){x=a===null||c===void 0?b:a;x=a!==void 0&&a!==null?b:a;x=a===null||a===null}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function k(a,c){x=a===null||c===void 0?b:a,x=a!=null?b:a,x=a===null||a===null}
```

## prints {"mode":"copy"}: code

```
function k(a,c){x=a===null||c===void 0?b:a;x=a!==void 0&&a!==null?b:a;x=a===null||a===null}
```
