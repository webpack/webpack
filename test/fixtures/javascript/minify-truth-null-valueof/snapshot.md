## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,13] =[13,14] {[14,15] name[15,22] ([22,23] )[23,24] {[24,25] name[25,29] .[29,30] name[30,34] ([34,35] string[35,44|36,43]="valueOf" )[44,45] ;[45,46] return[46,52] +/-[53,54] num[54,55] }[55,56] }[56,57] ,[57,58] name[58,59] =[59,60] num[60,61] ;[61,62] if[62,64] ([64,65] !/~[65,66] name[66,67] ?[67,68] null[68,72] :[72,73] name[73,74] _=[74,76] num[76,77] )[77,78] name[78,82] .[82,83] name[83,87] ([87,88] string[88,94|89,93]="body" )[94,95] ;[95,96] name[96,103] .[103,104] name[104,107] ([107,108] name[108,112] .[112,113] name[113,122] ([122,123] [[123,124] name[124,125] ,[125,126] name[126,130] ][130,131] )[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,62] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,57]
      id: Identifier[12,13] name="a"
      init: ObjectExpression[14,57]
        properties: Property[15,56] method kind="init"
          key: Identifier[15,22] name="valueOf"
          value: FunctionExpression[22,56]
            body: BlockStatement[24,56]
              body[0]: ExpressionStatement[25,46]
                expression: CallExpression[25,45]
                  callee: MemberExpression[25,34]
                    object: Identifier[25,29] name="seen"
                    property: Identifier[30,34] name="push"
                  arguments: Literal[35,44] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[46,55]
                argument: UnaryExpression[53,55] prefix operator="-"
                  argument: Literal[54,55] value=1 raw="1"
    declarations[2]: VariableDeclarator[58,61]
      id: Identifier[58,59] name="b"
      init: Literal[60,61] value=2 raw="2"
  body[1]: IfStatement[62,96]
    test: ConditionalExpression[65,77]
      test: UnaryExpression[65,67] prefix operator="~"
        argument: Identifier[66,67] name="a"
      consequent: Literal[68,72] raw="null"
      alternate: AssignmentExpression[73,77] operator="+="
        left: Identifier[73,74] name="b"
        right: Literal[76,77] value=3 raw="3"
    consequent: ExpressionStatement[78,96]
      expression: CallExpression[78,95]
        callee: MemberExpression[78,87]
          object: Identifier[78,82] name="seen"
          property: Identifier[83,87] name="push"
        arguments: Literal[88,94] value="body" raw="\"body\""
  body[2]: ExpressionStatement[96,134]
    expression: CallExpression[96,133]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: CallExpression[108,132]
        callee: MemberExpression[108,122]
          object: Identifier[108,112] name="JSON"
          property: Identifier[113,122] name="stringify"
        arguments: ArrayExpression[123,131]
          elements[0]: Identifier[124,125] name="b"
          elements[1]: Identifier[126,130] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
a =
  {
    valueOf() {
      seen.push("valueOf");
      return -1;
    }
  },
b = 2;
if (~a ? null : b += 3) seen.push("body");
console.log(JSON.stringify([b, seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[],a={valueOf(){seen.push("valueOf");return-1}},b=2;if(~a?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],a={valueOf:()=>(seen.push(`valueOf`),-1)},b=2;!~a&&(b+=3)&&seen.push(`body`),console.log(JSON.stringify([b,seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[],a={valueOf(){seen.push("valueOf");return -1}},b=2;if(~a?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));

```
