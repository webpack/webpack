## tokenizes: tokens

```
name[0,5] [[5,6] name[6,12] .[12,13] name[13,20] ][20,21] =[21,22] name[22,23] ;[23,24] name[24,29] .[29,30] name[30,39] .[39,40] name[40,51] =[51,52] name[52,53] ;[53,54] name[54,55] =[55,56] [[56,57] num[57,58] ][58,59] .[59,60] name[60,66] ([66,67] num[67,68] )[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: MemberExpression[0,21] computed
        object: Identifier[0,5] name="Array"
        property: MemberExpression[6,20]
          object: Identifier[6,12] name="Symbol"
          property: Identifier[13,20] name="species"
      right: Identifier[22,23] name="g"
  body[1]: ExpressionStatement[24,54]
    expression: AssignmentExpression[24,53] operator="="
      left: MemberExpression[24,51]
        object: MemberExpression[24,39]
          object: Identifier[24,29] name="Array"
          property: Identifier[30,39] name="prototype"
        property: Identifier[40,51] name="constructor"
      right: Identifier[52,53] name="h"
  body[2]: ExpressionStatement[54,69]
    expression: AssignmentExpression[54,69] operator="="
      left: Identifier[54,55] name="x"
      right: CallExpression[56,69]
        callee: MemberExpression[56,66]
          object: ArrayExpression[56,59]
            elements: Literal[57,58] value=1 raw="1"
          property: Identifier[60,66] name="concat"
        arguments: Literal[67,68] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Array[Symbol.species] = g;
Array.prototype.constructor = h;
x = [1].concat(2);
```

## prints {"mode":"minify"}: code

```
Array[Symbol.species]=g;Array.prototype.constructor=h;x=[1].concat(2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Array[Symbol.species]=g,Array.prototype.constructor=h,x=[1].concat(2);
```

## prints {"mode":"copy"}: code

```
Array[Symbol.species]=g;Array.prototype.constructor=h;x=[1].concat(2)
```
