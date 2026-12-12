## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] [[15,16] name[16,22] .[22,23] name[23,41] ][41,42] =[42,43] !/~[43,44] num[44,45] ;[45,46] name[46,47] =[47,48] [[48,49] num[49,50] ][50,51] .[51,52] name[52,58] ([58,59] [[59,60] num[60,61] ][61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: AssignmentExpression[0,45] operator="="
      left: MemberExpression[0,42] computed
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: MemberExpression[16,41]
          object: Identifier[16,22] name="Symbol"
          property: Identifier[23,41] name="isConcatSpreadable"
      right: UnaryExpression[43,45] prefix operator="!"
        argument: Literal[44,45] value=1 raw="1"
  body[1]: ExpressionStatement[46,63]
    expression: AssignmentExpression[46,63] operator="="
      left: Identifier[46,47] name="x"
      right: CallExpression[48,63]
        callee: MemberExpression[48,58]
          object: ArrayExpression[48,51]
            elements: Literal[49,50] value=1 raw="1"
          property: Identifier[52,58] name="concat"
        arguments: ArrayExpression[59,62]
          elements: Literal[60,61] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Array.prototype[Symbol.isConcatSpreadable] = !1;
x = [1].concat([2]);
```

## prints {"mode":"minify"}: code

```
Array.prototype[Symbol.isConcatSpreadable]=!1;x=[1].concat([2]);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Array.prototype[Symbol.isConcatSpreadable]=!1,x=[1].concat([2]);
```

## prints {"mode":"copy"}: code

```
Array.prototype[Symbol.isConcatSpreadable]=!1;x=[1].concat([2])
```
