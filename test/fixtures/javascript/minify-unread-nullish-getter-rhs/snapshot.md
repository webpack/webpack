## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,18] =[18,19] {[19,20] name[20,23] name[24,29] ([29,30] )[30,31] {[31,32] name[32,36] .[36,37] name[37,41] ([41,42] string[42,47|43,46]="get" )[47,48] ;[48,49] return[49,55] null[56,60] }[60,61] }[61,62] ,[62,63] name[63,64] ;[64,65] ([65,66] name[66,67] =[67,68] name[68,74] .[74,75] name[75,80] )[80,81] ==/!=/===/!==[81,83] null[83,87] ||[87,89] name[89,93] .[93,94] name[94,98] ([98,99] string[99,109|100,108]="fallback" )[109,110] ;[110,111] name[111,118] .[118,119] name[119,122] ([122,123] name[123,127] .[127,128] name[128,137] ([137,138] [[138,139] name[139,140] ,[140,141] name[141,145] ][145,146] )[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,62]
      id: Identifier[12,18] name="object"
      init: ObjectExpression[19,62]
        properties: Property[20,61] kind="get"
          key: Identifier[24,29] name="value"
          value: FunctionExpression[29,61]
            body: BlockStatement[31,61]
              body[0]: ExpressionStatement[32,49]
                expression: CallExpression[32,48]
                  callee: MemberExpression[32,41]
                    object: Identifier[32,36] name="seen"
                    property: Identifier[37,41] name="push"
                  arguments: Literal[42,47] value="get" raw="\"get\""
              body[1]: ReturnStatement[49,60]
                argument: Literal[56,60] raw="null"
    declarations[2]: VariableDeclarator[63,64]
      id: Identifier[63,64] name="a"
  body[1]: ExpressionStatement[65,111]
    expression: LogicalExpression[65,110] operator="||"
      left: BinaryExpression[65,87] operator="!="
        left: AssignmentExpression[66,80] operator="="
          left: Identifier[66,67] name="a"
          right: MemberExpression[68,80]
            object: Identifier[68,74] name="object"
            property: Identifier[75,80] name="value"
        right: Literal[83,87] raw="null"
      right: CallExpression[89,110]
        callee: MemberExpression[89,98]
          object: Identifier[89,93] name="seen"
          property: Identifier[94,98] name="push"
        arguments: Literal[99,109] value="fallback" raw="\"fallback\""
  body[2]: ExpressionStatement[111,149]
    expression: CallExpression[111,148]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments: CallExpression[123,147]
        callee: MemberExpression[123,137]
          object: Identifier[123,127] name="JSON"
          property: Identifier[128,137] name="stringify"
        arguments: ArrayExpression[138,146]
          elements[0]: Identifier[139,140] name="a"
          elements[1]: Identifier[141,145] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
object =
  {
    get value() {
      seen.push("get");
      return null;
    }
  },
a;
(a = object.value) != null || seen.push("fallback");
console.log(JSON.stringify([a, seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[],object={get value(){seen.push("get");return null}},a;(a=object.value)!=null||seen.push("fallback");console.log(JSON.stringify([a,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],object={get value(){return seen.push(`get`),null}},a;(a=object.value)??seen.push(`fallback`),console.log(JSON.stringify([a,seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[],object={get value(){seen.push("get");return null}},a;(a=object.value)!=null||seen.push("fallback");console.log(JSON.stringify([a,seen]));

```
