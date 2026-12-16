## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,13] =[13,14] ([14,15] true[15,19] ?[19,20] null[20,24] :[24,25] name[25,26] _=[26,28] num[28,29] )[29,30] ??[30,32] num[32,33] ;[33,34] name[34,41] .[41,42] name[42,45] ([45,46] name[46,50] .[50,51] name[51,60] ([60,61] [[61,62] name[62,67] ,[67,68] name[68,69] ][69,70] )[70,71] )[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="b"
      init: Literal[6,7] value=2 raw="2"
    declarations[1]: VariableDeclarator[8,33]
      id: Identifier[8,13] name="value"
      init: LogicalExpression[14,33] operator="??"
        left: ConditionalExpression[15,29]
          test: Literal[15,19] value=true raw="true"
          consequent: Literal[20,24] raw="null"
          alternate: AssignmentExpression[25,29] operator="+="
            left: Identifier[25,26] name="b"
            right: Literal[28,29] value=3 raw="3"
        right: Literal[32,33] value=9 raw="9"
  body[1]: ExpressionStatement[34,73]
    expression: CallExpression[34,72]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: CallExpression[46,71]
        callee: MemberExpression[46,60]
          object: Identifier[46,50] name="JSON"
          property: Identifier[51,60] name="stringify"
        arguments: ArrayExpression[61,70]
          elements[0]: Identifier[62,67] name="value"
          elements[1]: Identifier[68,69] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 2, value = (true ? null : b += 3) ?? 9;
console.log(JSON.stringify([value, b]));
```

## prints {"mode":"minify"}: code

```
var b=2,value=(true?null:b+=3)??9;console.log(JSON.stringify([value,b]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var b=2,value=9;console.log(JSON.stringify([value,b]));
```

## prints {"mode":"copy"}: code

```
var b=2,value=(true?null:b+=3)??9;console.log(JSON.stringify([value,b]));

```
