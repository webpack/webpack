## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[6,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[14,22] name[23,31] ([31,32] )[32,33] {[33,34] name[34,38] .[38,39] name[39,43] ([43,44] string[44,54|45,53]="fallback" )[54,55] }[55,56] var[56,59] name[60,66] =[66,67] num[67,68] ;[68,69] ([69,70] name[70,71] =[71,72] name[72,78] )[78,79] ==/!=/===/!==[79,81] null[81,85] ||[85,87] name[87,95] ([95,96] )[96,97] ;[97,98] name[98,104] =[104,105] null[105,109] ;[109,110] ([110,111] name[111,112] =[112,113] name[113,119] )[119,120] ==/!=/===/!==[120,122] null[122,126] ||[126,128] name[128,136] ([136,137] )[137,138] ;[138,139] name[139,146] .[146,147] name[147,150] ([150,151] name[151,155] .[155,156] name[156,165] ([165,166] [[166,167] name[167,168] ,[168,169] name[169,173] ][173,174] )[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,13]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,31] name="fallback"
    body: BlockStatement[33,56]
      body: ExpressionStatement[34,55]
        expression: CallExpression[34,55]
          callee: MemberExpression[34,43]
            object: Identifier[34,38] name="seen"
            property: Identifier[39,43] name="push"
          arguments: Literal[44,54] value="fallback" raw="\"fallback\""
  body[2]: VariableDeclaration[56,69] kind="var"
    declarations: VariableDeclarator[60,68]
      id: Identifier[60,66] name="source"
      init: Literal[67,68] value=4 raw="4"
  body[3]: ExpressionStatement[69,98]
    expression: LogicalExpression[69,97] operator="||"
      left: BinaryExpression[69,85] operator="!="
        left: AssignmentExpression[70,78] operator="="
          left: Identifier[70,71] name="a"
          right: Identifier[72,78] name="source"
        right: Literal[81,85] raw="null"
      right: CallExpression[87,97]
        callee: Identifier[87,95] name="fallback"
  body[4]: ExpressionStatement[98,110]
    expression: AssignmentExpression[98,109] operator="="
      left: Identifier[98,104] name="source"
      right: Literal[105,109] raw="null"
  body[5]: ExpressionStatement[110,139]
    expression: LogicalExpression[110,138] operator="||"
      left: BinaryExpression[110,126] operator="!="
        left: AssignmentExpression[111,119] operator="="
          left: Identifier[111,112] name="a"
          right: Identifier[113,119] name="source"
        right: Literal[122,126] raw="null"
      right: CallExpression[128,138]
        callee: Identifier[128,136] name="fallback"
  body[6]: ExpressionStatement[139,177]
    expression: CallExpression[139,176]
      callee: MemberExpression[139,150]
        object: Identifier[139,146] name="console"
        property: Identifier[147,150] name="log"
      arguments: CallExpression[151,175]
        callee: MemberExpression[151,165]
          object: Identifier[151,155] name="JSON"
          property: Identifier[156,165] name="stringify"
        arguments: ArrayExpression[166,174]
          elements[0]: Identifier[167,168] name="a"
          elements[1]: Identifier[169,173] name="seen"
```

## prints {"mode":"beautify"}: code

```
var a, seen = [];
function fallback() {
  seen.push("fallback");
}
var source = 4;
(a = source) != null || fallback();
source = null;
(a = source) != null || fallback();
console.log(JSON.stringify([a, seen]));
```

## prints {"mode":"minify"}: code

```
var a,seen=[];function fallback(){seen.push("fallback")}var source=4;(a=source)!=null||fallback();source=null;(a=source)!=null||fallback();console.log(JSON.stringify([a,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var a,seen=[];function fallback(){seen.push(`fallback`)}var source=4;(a=source)??fallback(),source=null,(a=source)??fallback(),console.log(JSON.stringify([a,seen]));
```

## prints {"mode":"copy"}: code

```
var a,seen=[];function fallback(){seen.push("fallback")}var source=4;(a=source)!=null||fallback();source=null;(a=source)!=null||fallback();console.log(JSON.stringify([a,seen]));

```
