## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,28] ,[28,29] name[30,38] )[38,39] {[40,41] return[43,49] [[50,51] name[51,59] ([59,60] name[60,65] )[65,66] ,[66,67] name[68,74] .[74,75] name[75,81] ][81,82] .[82,83] name[83,87] ([87,88] )[88,89] ;[89,90] }[91,92] name[94,104] .[104,105] name[105,108] =[109,110] ([111,112] name[112,117] ,[117,118] name[119,129] ,[129,130] name[131,138] )[138,139] =>[140,142] name[144,149] ([149,150] name[150,155] ,[155,156] name[157,167] .[167,168] name[168,174] ,[174,175] ([176,177] name[177,182] )[182,183] =>[184,186] name[187,197] ([197,198] name[198,203] ,[203,204] name[205,212] )[212,213] )[213,214] ;[214,215] name[217,227] .[227,228] name[228,234] =[235,236] [[237,238] string[238,241|239,240]="a" ][241,242] ;[242,243] name[244,251] .[251,252] name[252,255] ([255,256] name[256,266] .[266,267] name[267,270] ([270,271] num[271,272] ,[272,273] ([274,275] name[275,280] ,[280,281] name[282,289] )[289,290] =>[291,293] name[294,299] +/-[300,301] name[302,309] ,[309,310] num[311,312] )[312,313] )[313,314] ;[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,14] name="limit"
    params[0]: Identifier[15,20] name="event"
    params[1]: Identifier[22,28] name="fields"
    params[2]: Identifier[30,38] name="modifier"
    body: BlockStatement[40,92]
      body: ReturnStatement[43,90]
        argument: CallExpression[50,89]
          callee: MemberExpression[50,87]
            object: ArrayExpression[50,82]
              elements[0]: CallExpression[51,66]
                callee: Identifier[51,59] name="modifier"
                arguments: Identifier[60,65] name="event"
              elements[1]: MemberExpression[68,81]
                object: Identifier[68,74] name="fields"
                property: Identifier[75,81] name="length"
            property: Identifier[83,87] name="join"
  body[1]: ExpressionStatement[94,215]
    expression: AssignmentExpression[94,214] operator="="
      left: MemberExpression[94,108]
        object: Identifier[94,104] name="globalThis"
        property: Identifier[105,108] name="run"
      right: ArrowFunctionExpression[111,214] expression
        params[0]: Identifier[112,117] name="event"
        params[1]: Identifier[119,129] name="beforeSend"
        params[2]: Identifier[131,138] name="context"
        body: CallExpression[144,214]
          callee: Identifier[144,149] name="limit"
          arguments[0]: Identifier[150,155] name="event"
          arguments[1]: MemberExpression[157,174]
            object: Identifier[157,167] name="globalThis"
            property: Identifier[168,174] name="fields"
          arguments[2]: ArrowFunctionExpression[176,213] expression
            params: Identifier[177,182] name="value"
            body: CallExpression[187,213]
              callee: Identifier[187,197] name="beforeSend"
              arguments[0]: Identifier[198,203] name="value"
              arguments[1]: Identifier[205,212] name="context"
  body[2]: ExpressionStatement[217,243]
    expression: AssignmentExpression[217,242] operator="="
      left: MemberExpression[217,234]
        object: Identifier[217,227] name="globalThis"
        property: Identifier[228,234] name="fields"
      right: ArrayExpression[237,242]
        elements: Literal[238,241] value="a" raw="\"a\""
  body[3]: ExpressionStatement[244,315]
    expression: CallExpression[244,314]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments: CallExpression[256,313]
        callee: MemberExpression[256,270]
          object: Identifier[256,266] name="globalThis"
          property: Identifier[267,270] name="run"
        arguments[0]: Literal[271,272] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[274,309] expression
          params[0]: Identifier[275,280] name="value"
          params[1]: Identifier[282,289] name="context"
          body: BinaryExpression[294,309] operator="+"
            left: Identifier[294,299] name="value"
            right: Identifier[302,309] name="context"
        arguments[2]: Literal[311,312] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function limit(event, fields, modifier) {
  return [modifier(event), fields.length].join();
}

globalThis.run = (event, beforeSend, context) => limit(
  event,
  globalThis.fields,
  (value) => beforeSend(value, context)
);

globalThis.fields = ["a"];
console.log(globalThis.run(1, (value, context) => value + context, 2));
```

## prints {"mode":"minify"}: code

```
function limit(event,fields,modifier){return[modifier(event),fields.length].join()}globalThis.run=(event,beforeSend,context)=>limit(event,globalThis.fields,value=>beforeSend(value,context));globalThis.fields=["a"];console.log(globalThis.run(1,(value,context)=>value+context,2));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.run=(event,beforeSend,context)=>function(event,fields){return[beforeSend(event,context),fields.length].join()}(event,globalThis.fields),globalThis.fields=["a"],console.log(globalThis.run(1,(value,context)=>value+context,2));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.run=(e,n,o)=>function(e,l){return[n(e,o),l.length].join()}(e,globalThis.fields),globalThis.fields=["a"],console.log(globalThis.run(1,(e,l)=>e+l,2));
```

## prints {"mode":"minify","compress":{},"mangle":{"keepFnames":true},"sourceType":"module"}: code

```
globalThis.run=(e,n,o)=>function(e,l){return[n(e,o),l.length].join()}(e,globalThis.fields),globalThis.fields=["a"],console.log(globalThis.run(1,(e,l)=>e+l,2));
```

## prints {"mode":"copy"}: code

```
function limit(event, fields, modifier) {
	return [modifier(event), fields.length].join();
}

globalThis.run = (event, beforeSend, context) =>
	limit(event, globalThis.fields, (value) => beforeSend(value, context));

globalThis.fields = ["a"];
console.log(globalThis.run(1, (value, context) => value + context, 2));

```
