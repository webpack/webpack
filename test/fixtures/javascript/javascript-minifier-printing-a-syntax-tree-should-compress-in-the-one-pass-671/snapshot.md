## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] =[11,12] name[12,13] ;[13,14] name[14,20] .[20,21] name[21,30] =[30,31] name[31,32] ;[32,33] name[33,34] =[34,35] [[35,36] name[36,40] .[40,41] name[41,44] ([44,45] +/-[45,46] num[46,47] )[47,48] ,[48,49] name[49,57] ([57,58] string[58,61|59,60]="1" )[61,62] ,[62,63] string[63,66|64,65]="a" .[66,67] name[67,73] ([73,74] string[74,77|75,76]="b" )[77,78] ,[78,79] name[79,85] .[85,86] name[86,98] ([98,99] num[99,101] )[101,102] ][102,103] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: MemberExpression[0,11]
        object: Identifier[0,6] name="window"
        property: Identifier[7,11] name="Math"
      right: Identifier[12,13] name="m"
  body[1]: ExpressionStatement[14,33]
    expression: AssignmentExpression[14,32] operator="="
      left: MemberExpression[14,30]
        object: Identifier[14,20] name="String"
        property: Identifier[21,30] name="prototype"
      right: Identifier[31,32] name="p"
  body[2]: ExpressionStatement[33,103]
    expression: AssignmentExpression[33,103] operator="="
      left: Identifier[33,34] name="x"
      right: ArrayExpression[35,103]
        elements[0]: CallExpression[36,48]
          callee: MemberExpression[36,44]
            object: Identifier[36,40] name="Math"
            property: Identifier[41,44] name="abs"
          arguments: UnaryExpression[45,47] prefix operator="-"
            argument: Literal[46,47] value=1 raw="1"
        elements[1]: CallExpression[49,62]
          callee: Identifier[49,57] name="parseInt"
          arguments: Literal[58,61] value="1" raw="\"1\""
        elements[2]: CallExpression[63,78]
          callee: MemberExpression[63,73]
            object: Literal[63,66] value="a" raw="\"a\""
            property: Identifier[67,73] name="concat"
          arguments: Literal[74,77] value="b" raw="\"b\""
        elements[3]: CallExpression[79,102]
          callee: MemberExpression[79,98]
            object: Identifier[79,85] name="String"
            property: Identifier[86,98] name="fromCharCode"
          arguments: Literal[99,101] value=65 raw="65"
```

## prints {"mode":"beautify"}: code

```
window.Math = m;
String.prototype = p;
x = [Math.abs(-1), parseInt("1"), "a".concat("b"), String.fromCharCode(65)];
```

## prints {"mode":"minify"}: code

```
window.Math=m;String.prototype=p;x=[Math.abs(-1),parseInt("1"),"a".concat("b"),String.fromCharCode(65)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
window.Math=m,String.prototype=p,x=[Math.abs(-1),1,"a".concat("b"),"A"];
```

## prints {"mode":"copy"}: code

```
window.Math=m;String.prototype=p;x=[Math.abs(-1),parseInt("1"),"a".concat("b"),String.fromCharCode(65)]
```
