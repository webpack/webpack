## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,32] ,[32,33] string[34,44|35,43]="external" ,[44,45] {[46,47] name[49,61] :[61,62] true[63,67] ,[67,68] name[70,73] :[73,74] function[75,83] name[84,88] ([88,89] )[89,90] {[91,92] return[93,99] name[100,104] .[104,105] name[105,111] ==/!=/===/!==[112,115] null[116,120] ?[121,122] +/-[123,124] num[124,125] :[126,127] name[128,132] .[132,133] name[133,139] .[139,140] name[140,146] ;[146,147] }[148,149] }[150,151] )[151,152] ;[152,153] function[154,162] name[163,173] ([173,174] name[174,179] )[179,180] {[181,182] return[183,189] ([190,191] ([191,192] )[192,193] =>[194,196] name[197,205] )[205,206] ([206,207] name[207,217] ([217,218] )[218,219] )[219,220] ;[220,221] }[222,223] name[224,231] .[231,232] name[232,235] ([235,236] name[236,246] ([246,247] num[247,248] )[248,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: ExpressionStatement[0,153]
    expression: CallExpression[0,152]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: Identifier[22,32] name="globalThis"
      arguments[1]: Literal[34,44] value="external" raw="\"external\""
      arguments[2]: ObjectExpression[46,151]
        properties[0]: Property[49,67] kind="init"
          key: Identifier[49,61] name="configurable"
          value: Literal[63,67] value=true raw="true"
        properties[1]: Property[70,149] kind="init"
          key: Identifier[70,73] name="get"
          value: FunctionExpression[75,149]
            id: Identifier[84,88] name="read"
            body: BlockStatement[91,149]
              body: ReturnStatement[93,147]
                argument: ConditionalExpression[100,146]
                  test: BinaryExpression[100,120] operator="==="
                    left: MemberExpression[100,111]
                      object: Identifier[100,104] name="read"
                      property: Identifier[105,111] name="caller"
                    right: Literal[116,120] raw="null"
                  consequent: UnaryExpression[123,125] prefix operator="-"
                    argument: Literal[124,125] value=1 raw="1"
                  alternate: MemberExpression[128,146]
                    object: MemberExpression[128,139]
                      object: Identifier[128,132] name="read"
                      property: Identifier[133,139] name="caller"
                    property: Identifier[140,146] name="length"
  body[1]: FunctionDeclaration[154,223]
    id: Identifier[163,173] name="observable"
    params: Identifier[174,179] name="value"
    body: BlockStatement[181,223]
      body: ReturnStatement[183,221]
        argument: CallExpression[190,220]
          callee: ArrowFunctionExpression[191,205] expression
            body: Identifier[197,205] name="external"
          arguments: CallExpression[207,219]
            callee: Identifier[207,217] name="sideEffect"
  body[2]: ExpressionStatement[224,251]
    expression: CallExpression[224,250]
      callee: MemberExpression[224,235]
        object: Identifier[224,231] name="console"
        property: Identifier[232,235] name="log"
      arguments: CallExpression[236,249]
        callee: Identifier[236,246] name="observable"
        arguments: Literal[247,248] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  globalThis,
  "external",
  {
    configurable: true,
    get: function read() {
      return read.caller === null ? -1 : read.caller.length;
    },
  }
);
function observable(value) {
  return (() => external)(sideEffect());
}
console.log(observable(1));
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(globalThis,"external",{configurable:true,get:function read(){return read.caller===null?-1:read.caller.length}});function observable(value){return(()=>external)(sideEffect())}console.log(observable(1));
```

## prints {"mode":"minify","module":false,"sourceType":"script","compress":{"keep_fargs":true},"mangle":false}: code

```
function observable(value){return(()=>external)(sideEffect())}Object.defineProperty(globalThis,"external",{configurable:!0,get:function read(){return read.caller===null?-1:read.caller.length}}),console.log(observable(1));
```

## prints {"mode":"minify","module":false,"sourceType":"script","compress":false,"mangle":false}: code

```
Object.defineProperty(globalThis,"external",{configurable:true,get:function read(){return read.caller===null?-1:read.caller.length}});function observable(value){return(()=>external)(sideEffect())}console.log(observable(1));
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(globalThis, "external", {
 configurable: true,
 get: function read() { return read.caller === null ? -1 : read.caller.length; }
});
function observable(value) { return (() => external)(sideEffect()); }
console.log(observable(1));

```
