## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] =[8,9] name[9,10] ;[10,11] name[11,17] .[17,18] name[18,27] .[27,28] name[28,34] =[34,35] name[35,36] ;[36,37] name[37,47] .[47,48] name[48,58] =[58,59] name[59,60] ;[60,61] name[61,65] [[65,66] num[66,67] ][67,68] =[68,69] name[69,70] ;[70,71] name[71,72] =[72,73] [[73,74] name[74,78] .[78,79] name[79,82] ([82,83] +/-[83,84] num[84,85] )[85,86] ,[86,87] string[87,90|88,89]="a" .[90,91] name[91,97] ([97,98] string[98,101|99,100]="b" )[101,102] ,[102,103] name[103,113] ([113,114] string[114,117|115,116]="1" )[117,118] ,[118,119] name[119,123] .[123,124] name[124,127] ([127,128] num[128,129] ,[129,130] num[130,131] )[131,132] ,[132,133] name[133,141] ([141,142] string[142,145|143,144]="1" )[145,146] ][146,147] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="abs"
      right: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[11,37]
    expression: AssignmentExpression[11,36] operator="="
      left: MemberExpression[11,34]
        object: MemberExpression[11,27]
          object: Identifier[11,17] name="String"
          property: Identifier[18,27] name="prototype"
        property: Identifier[28,34] name="concat"
      right: Identifier[35,36] name="g"
  body[2]: ExpressionStatement[37,61]
    expression: AssignmentExpression[37,60] operator="="
      left: MemberExpression[37,58]
        object: Identifier[37,47] name="globalThis"
        property: Identifier[48,58] name="parseFloat"
      right: Identifier[59,60] name="h"
  body[3]: ExpressionStatement[61,71]
    expression: AssignmentExpression[61,70] operator="="
      left: MemberExpression[61,68] computed
        object: Identifier[61,65] name="Math"
        property: Literal[66,67] value=1 raw="1"
      right: Identifier[69,70] name="k"
  body[4]: ExpressionStatement[71,147]
    expression: AssignmentExpression[71,147] operator="="
      left: Identifier[71,72] name="x"
      right: ArrayExpression[73,147]
        elements[0]: CallExpression[74,86]
          callee: MemberExpression[74,82]
            object: Identifier[74,78] name="Math"
            property: Identifier[79,82] name="abs"
          arguments: UnaryExpression[83,85] prefix operator="-"
            argument: Literal[84,85] value=1 raw="1"
        elements[1]: CallExpression[87,102]
          callee: MemberExpression[87,97]
            object: Literal[87,90] value="a" raw="\"a\""
            property: Identifier[91,97] name="concat"
          arguments: Literal[98,101] value="b" raw="\"b\""
        elements[2]: CallExpression[103,118]
          callee: Identifier[103,113] name="parseFloat"
          arguments: Literal[114,117] value="1" raw="\"1\""
        elements[3]: CallExpression[119,132]
          callee: MemberExpression[119,127]
            object: Identifier[119,123] name="Math"
            property: Identifier[124,127] name="max"
          arguments[0]: Literal[128,129] value=1 raw="1"
          arguments[1]: Literal[130,131] value=2 raw="2"
        elements[4]: CallExpression[133,146]
          callee: Identifier[133,141] name="parseInt"
          arguments: Literal[142,145] value="1" raw="\"1\""
```

## prints {"mode":"beautify"}: code

```
Math.abs = f;
String.prototype.concat = g;
globalThis.parseFloat = h;
Math[1] = k;
x =
  [
    Math.abs(-1),
    "a".concat("b"),
    parseFloat("1"),
    Math.max(1, 2),
    parseInt("1")
  ];
```

## prints {"mode":"minify"}: code

```
Math.abs=f;String.prototype.concat=g;globalThis.parseFloat=h;Math[1]=k;x=[Math.abs(-1),"a".concat("b"),parseFloat("1"),Math.max(1,2),parseInt("1")];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Math.abs=f,String.prototype.concat=g,globalThis.parseFloat=h,Math[1]=k,x=[Math.abs(-1),"a".concat("b"),parseFloat("1"),2,1];
```

## prints {"mode":"copy"}: code

```
Math.abs=f;String.prototype.concat=g;globalThis.parseFloat=h;Math[1]=k;x=[Math.abs(-1),"a".concat("b"),parseFloat("1"),Math.max(1,2),parseInt("1")]
```
