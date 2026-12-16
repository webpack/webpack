## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,18] =[18,19] {[19,20] name[20,23] name[24,29] ([29,30] )[30,31] {[31,32] name[32,36] .[36,37] name[37,41] ([41,42] string[42,47|43,46]="get" )[47,48] ;[48,49] return[49,55] num[56,57] }[57,58] }[58,59] ,[59,60] name[60,61] =[61,62] num[62,63] ;[63,64] if[64,66] ([66,67] name[67,73] .[73,74] name[74,79] ?[79,80] null[80,84] :[84,85] name[85,86] _=[86,88] num[88,89] )[89,90] name[90,94] .[94,95] name[95,99] ([99,100] string[100,106|101,105]="body" )[106,107] ;[107,108] name[108,115] .[115,116] name[116,119] ([119,120] name[120,124] .[124,125] name[125,134] ([134,135] [[135,136] name[136,137] ,[137,138] name[138,142] ][142,143] )[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: VariableDeclaration[0,64] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,59]
      id: Identifier[12,18] name="object"
      init: ObjectExpression[19,59]
        properties: Property[20,58] kind="get"
          key: Identifier[24,29] name="value"
          value: FunctionExpression[29,58]
            body: BlockStatement[31,58]
              body[0]: ExpressionStatement[32,49]
                expression: CallExpression[32,48]
                  callee: MemberExpression[32,41]
                    object: Identifier[32,36] name="seen"
                    property: Identifier[37,41] name="push"
                  arguments: Literal[42,47] value="get" raw="\"get\""
              body[1]: ReturnStatement[49,57]
                argument: Literal[56,57] value=0 raw="0"
    declarations[2]: VariableDeclarator[60,63]
      id: Identifier[60,61] name="b"
      init: Literal[62,63] value=2 raw="2"
  body[1]: IfStatement[64,108]
    test: ConditionalExpression[67,89]
      test: MemberExpression[67,79]
        object: Identifier[67,73] name="object"
        property: Identifier[74,79] name="value"
      consequent: Literal[80,84] raw="null"
      alternate: AssignmentExpression[85,89] operator="+="
        left: Identifier[85,86] name="b"
        right: Literal[88,89] value=3 raw="3"
    consequent: ExpressionStatement[90,108]
      expression: CallExpression[90,107]
        callee: MemberExpression[90,99]
          object: Identifier[90,94] name="seen"
          property: Identifier[95,99] name="push"
        arguments: Literal[100,106] value="body" raw="\"body\""
  body[2]: ExpressionStatement[108,146]
    expression: CallExpression[108,145]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments: CallExpression[120,144]
        callee: MemberExpression[120,134]
          object: Identifier[120,124] name="JSON"
          property: Identifier[125,134] name="stringify"
        arguments: ArrayExpression[135,143]
          elements[0]: Identifier[136,137] name="b"
          elements[1]: Identifier[138,142] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
object =
  {
    get value() {
      seen.push("get");
      return 0;
    }
  },
b = 2;
if (object.value ? null : b += 3) seen.push("body");
console.log(JSON.stringify([b, seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[],object={get value(){seen.push("get");return 0}},b=2;if(object.value?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],object={get value(){return seen.push(`get`),0}},b=2;!object.value&&(b+=3)&&seen.push(`body`),console.log(JSON.stringify([b,seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[],object={get value(){seen.push("get");return 0}},b=2;if(object.value?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));

```
