## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] [[16,17] name[17,23] .[23,24] name[24,42] ][42,43] =[43,44] !/~[44,45] num[45,46] ;[46,47] name[47,48] =[48,49] [[49,50] num[50,51] ][51,52] .[52,53] name[53,59] ([59,60] [[60,61] num[61,62] ][62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,47]
    expression: AssignmentExpression[0,46] operator="="
      left: MemberExpression[0,43] computed
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: MemberExpression[17,42]
          object: Identifier[17,23] name="Symbol"
          property: Identifier[24,42] name="isConcatSpreadable"
      right: UnaryExpression[44,46] prefix operator="!"
        argument: Literal[45,46] value=1 raw="1"
  body[1]: ExpressionStatement[47,64]
    expression: AssignmentExpression[47,64] operator="="
      left: Identifier[47,48] name="x"
      right: CallExpression[49,64]
        callee: MemberExpression[49,59]
          object: ArrayExpression[49,52]
            elements: Literal[50,51] value=1 raw="1"
          property: Identifier[53,59] name="concat"
        arguments: ArrayExpression[60,63]
          elements: Literal[61,62] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Object.prototype[Symbol.isConcatSpreadable] = !1;
x = [1].concat([2]);
```

## prints {"mode":"minify"}: code

```
Object.prototype[Symbol.isConcatSpreadable]=!1;x=[1].concat([2]);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object.prototype[Symbol.isConcatSpreadable]=!1,x=[1].concat([2]);
```

## prints {"mode":"copy"}: code

```
Object.prototype[Symbol.isConcatSpreadable]=!1;x=[1].concat([2])
```
