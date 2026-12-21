## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] [[10,11] ][11,12] ;[12,13] var[13,16] name[17,21] =[21,22] {[22,23] name[23,26] name[27,30] ([30,31] )[31,32] {[32,33] name[33,38] .[38,39] name[39,43] ([43,44] string[44,49|45,48]="get" )[49,50] ;[50,51] return[51,57] function[58,66] ([66,67] )[67,68] {[68,69] name[69,74] .[74,75] name[75,79] ([79,80] string[80,87|81,86]="outer" )[87,88] }[88,89] }[89,90] }[90,91] ;[91,92] try[92,95] {[95,96] name[96,100] .[100,101] name[101,104] ([104,105] name[105,110] .[110,111] name[111,115] ([115,116] string[116,123|117,122]="first" )[123,124] ,[124,125] ([125,126] num[126,130] )[130,131] .[131,132] name[132,139] ([139,140] +/-[140,141] num[141,142] )[142,143] )[143,144] ;[144,145] name[145,150] .[150,151] name[151,155] ([155,156] string[156,167|157,166]="unreached" )[167,168] }[168,169] catch[169,174] ([174,175] name[175,176] )[176,177] {[177,178] name[178,183] .[183,184] name[184,188] ([188,189] name[189,190] .[190,191] name[191,195] )[195,196] }[196,197] name[197,204] .[204,205] name[205,208] ([208,209] name[209,214] .[214,215] name[215,219] ([219,220] string[220,223|221,222]="," )[223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[13,92] kind="var"
    declarations: VariableDeclarator[17,91]
      id: Identifier[17,21] name="sink"
      init: ObjectExpression[22,91]
        properties: Property[23,90] kind="get"
          key: Identifier[27,30] name="out"
          value: FunctionExpression[30,90]
            body: BlockStatement[32,90]
              body[0]: ExpressionStatement[33,51]
                expression: CallExpression[33,50]
                  callee: MemberExpression[33,43]
                    object: Identifier[33,38] name="trace"
                    property: Identifier[39,43] name="push"
                  arguments: Literal[44,49] value="get" raw="\"get\""
              body[1]: ReturnStatement[51,89]
                argument: FunctionExpression[58,89]
                  body: BlockStatement[68,89]
                    body: ExpressionStatement[69,88]
                      expression: CallExpression[69,88]
                        callee: MemberExpression[69,79]
                          object: Identifier[69,74] name="trace"
                          property: Identifier[75,79] name="push"
                        arguments: Literal[80,87] value="outer" raw="\"outer\""
  body[2]: TryStatement[92,197]
    block: BlockStatement[95,169]
      body[0]: ExpressionStatement[96,145]
        expression: CallExpression[96,144]
          callee: MemberExpression[96,104]
            object: Identifier[96,100] name="sink"
            property: Identifier[101,104] name="out"
          arguments[0]: CallExpression[105,124]
            callee: MemberExpression[105,115]
              object: Identifier[105,110] name="trace"
              property: Identifier[111,115] name="push"
            arguments: Literal[116,123] value="first" raw="\"first\""
          arguments[1]: CallExpression[125,143]
            callee: MemberExpression[125,139]
              object: Literal[126,130] value=1.23 raw="1.23"
              property: Identifier[132,139] name="toFixed"
            arguments: UnaryExpression[140,142] prefix operator="-"
              argument: Literal[141,142] value=1 raw="1"
      body[1]: ExpressionStatement[145,168]
        expression: CallExpression[145,168]
          callee: MemberExpression[145,155]
            object: Identifier[145,150] name="trace"
            property: Identifier[151,155] name="push"
          arguments: Literal[156,167] value="unreached" raw="\"unreached\""
    handler: CatchClause[169,197]
      param: Identifier[175,176] name="e"
      body: BlockStatement[177,197]
        body: ExpressionStatement[178,196]
          expression: CallExpression[178,196]
            callee: MemberExpression[178,188]
              object: Identifier[178,183] name="trace"
              property: Identifier[184,188] name="push"
            arguments: MemberExpression[189,195]
              object: Identifier[189,190] name="e"
              property: Identifier[191,195] name="name"
  body[3]: ExpressionStatement[197,226]
    expression: CallExpression[197,225]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: CallExpression[209,224]
        callee: MemberExpression[209,219]
          object: Identifier[209,214] name="trace"
          property: Identifier[215,219] name="join"
        arguments: Literal[220,223] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var trace = [];
var sink = {
  get out() {
    trace.push("get");
    return function () {
      trace.push("outer");
    };
  },
};
try {
  sink.out(trace.push("first"), 1.23.toFixed(-1));
  trace.push("unreached");
} catch (e) {
  trace.push(e.name);
}
console.log(trace.join(","));
```

## prints {"mode":"minify"}: code

```
var trace=[];var sink={get out(){trace.push("get");return function(){trace.push("outer")}}};try{sink.out(trace.push("first"),1.23.toFixed(-1));trace.push("unreached")}catch(e){trace.push(e.name)}console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
var trace=[],sink={get out(){return trace.push(`get`),function(){trace.push(`outer`)}}};try{sink.out(trace.push(`first`),1.23.toFixed(-1))}catch(e){trace.push(e.name)}console.log(trace.join(`,`));
```

## prints {"mode":"copy"}: code

```
var trace=[];var sink={get out(){trace.push("get");return function(){trace.push("outer")}}};try{sink.out(trace.push("first"),(1.23).toFixed(-1));trace.push("unreached")}catch(e){trace.push(e.name)}console.log(trace.join(","));

```
