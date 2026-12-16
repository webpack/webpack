## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] var[6,9] name[10,15] =[15,16] ([16,17] ([17,18] name[18,19] =[19,20] num[20,21] )[21,22] ==/!=/===/!==[22,24] null[24,28] ||[28,30] num[30,31] )[31,32] ;[32,33] name[33,40] .[40,41] name[41,44] ([44,45] name[45,49] .[49,50] name[50,59] ([59,60] [[60,61] name[61,66] ,[66,67] name[67,72] ==/!=/===/!==[72,75] true[75,79] ,[79,80] name[80,81] ][81,82] )[82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[6,33] kind="var"
    declarations: VariableDeclarator[10,32]
      id: Identifier[10,15] name="value"
      init: LogicalExpression[17,31] operator="||"
        left: BinaryExpression[17,28] operator="!="
          left: AssignmentExpression[18,21] operator="="
            left: Identifier[18,19] name="a"
            right: Literal[20,21] value=3 raw="3"
          right: Literal[24,28] raw="null"
        right: Literal[30,31] value=9 raw="9"
  body[2]: ExpressionStatement[33,85]
    expression: CallExpression[33,84]
      callee: MemberExpression[33,44]
        object: Identifier[33,40] name="console"
        property: Identifier[41,44] name="log"
      arguments: CallExpression[45,83]
        callee: MemberExpression[45,59]
          object: Identifier[45,49] name="JSON"
          property: Identifier[50,59] name="stringify"
        arguments: ArrayExpression[60,82]
          elements[0]: Identifier[61,66] name="value"
          elements[1]: BinaryExpression[67,79] operator="==="
            left: Identifier[67,72] name="value"
            right: Literal[75,79] value=true raw="true"
          elements[2]: Identifier[80,81] name="a"
```

## prints {"mode":"beautify"}: code

```
var a;
var value = (a = 3) != null || 9;
console.log(JSON.stringify([value, value === true, a]));
```

## prints {"mode":"minify"}: code

```
var a;var value=(a=3)!=null||9;console.log(JSON.stringify([value,value===true,a]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var a,value=(a=3)!=null||9;console.log(JSON.stringify([value,value===!0,a]));
```

## prints {"mode":"copy"}: code

```
var a;var value=((a=3)!=null||9);console.log(JSON.stringify([value,value===true,a]));

```
