## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[6,10] =[10,11] [[11,12] ][12,13] ;[13,14] name[14,20] .[20,21] name[21,35] ([35,36] name[36,46] ,[46,47] string[47,55|48,54]="source" ,[55,56] {[56,57] name[57,60] ([60,61] )[61,62] {[62,63] name[63,67] .[67,68] name[68,72] ([72,73] string[73,81|74,80]="source" )[81,82] ;[82,83] return[83,89] void[90,94] num[95,96] }[96,97] ,[97,98] name[98,110] :[110,111] true[111,115] }[115,116] )[116,117] ;[117,118] ([118,119] name[119,120] =[120,121] name[121,127] )[127,128] ==/!=/===/!==[128,130] null[130,134] ||[134,136] name[136,140] .[140,141] name[141,145] ([145,146] string[146,156|147,155]="fallback" )[156,157] ;[157,158] name[158,165] .[165,166] name[166,169] ([169,170] name[170,174] .[174,175] name[175,184] ([184,185] [[185,186] typeof[186,192] name[193,194] ,[194,195] name[195,199] ][199,200] )[200,201] )[201,202] ;[202,203] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,13]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[11,13]
  body[1]: ExpressionStatement[14,118]
    expression: CallExpression[14,117]
      callee: MemberExpression[14,35]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: Identifier[36,46] name="globalThis"
      arguments[1]: Literal[47,55] value="source" raw="\"source\""
      arguments[2]: ObjectExpression[56,116]
        properties[0]: Property[57,97] method kind="init"
          key: Identifier[57,60] name="get"
          value: FunctionExpression[60,97]
            body: BlockStatement[62,97]
              body[0]: ExpressionStatement[63,83]
                expression: CallExpression[63,82]
                  callee: MemberExpression[63,72]
                    object: Identifier[63,67] name="seen"
                    property: Identifier[68,72] name="push"
                  arguments: Literal[73,81] value="source" raw="\"source\""
              body[1]: ReturnStatement[83,96]
                argument: UnaryExpression[90,96] prefix operator="void"
                  argument: Literal[95,96] value=0 raw="0"
        properties[1]: Property[98,115] kind="init"
          key: Identifier[98,110] name="configurable"
          value: Literal[111,115] value=true raw="true"
  body[2]: ExpressionStatement[118,158]
    expression: LogicalExpression[118,157] operator="||"
      left: BinaryExpression[118,134] operator="!="
        left: AssignmentExpression[119,127] operator="="
          left: Identifier[119,120] name="a"
          right: Identifier[121,127] name="source"
        right: Literal[130,134] raw="null"
      right: CallExpression[136,157]
        callee: MemberExpression[136,145]
          object: Identifier[136,140] name="seen"
          property: Identifier[141,145] name="push"
        arguments: Literal[146,156] value="fallback" raw="\"fallback\""
  body[3]: ExpressionStatement[158,203]
    expression: CallExpression[158,202]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments: CallExpression[170,201]
        callee: MemberExpression[170,184]
          object: Identifier[170,174] name="JSON"
          property: Identifier[175,184] name="stringify"
        arguments: ArrayExpression[185,200]
          elements[0]: UnaryExpression[186,194] prefix operator="typeof"
            argument: Identifier[193,194] name="a"
          elements[1]: Identifier[195,199] name="seen"
```

## prints {"mode":"beautify"}: code

```
var a, seen = [];
Object.defineProperty(
  globalThis,
  "source",
  {
    get() {
      seen.push("source");
      return void 0;
    },
    configurable: true,
  }
);
(a = source) != null || seen.push("fallback");
console.log(JSON.stringify([typeof a, seen]));
```

## prints {"mode":"minify"}: code

```
var a,seen=[];Object.defineProperty(globalThis,"source",{get(){seen.push("source");return void 0},configurable:true});(a=source)!=null||seen.push("fallback");console.log(JSON.stringify([typeof a,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var a,seen=[];Object.defineProperty(globalThis,"source",{get(){seen.push(`source`)},configurable:!0}),(a=source)??seen.push(`fallback`),console.log(JSON.stringify([typeof a,seen]));
```

## prints {"mode":"copy"}: code

```
var a,seen=[];Object.defineProperty(globalThis,"source",{get(){seen.push("source");return void 0},configurable:true});(a=source)!=null||seen.push("fallback");console.log(JSON.stringify([typeof a,seen]));

```
