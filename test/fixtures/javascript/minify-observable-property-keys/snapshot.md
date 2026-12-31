## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] {[17,18] name[20,28] ([28,29] )[29,30] {[31,32] name[35,42] .[42,43] name[43,46] ([46,47] string[47,63|48,62]="key conversion" )[63,64] ;[64,65] return[68,74] string[75,82|76,81]="field" ;[82,83] }[85,86] }[87,88] ;[88,89] [[90,91] ][91,92] [[93,94] name[94,104] .[104,105] name[105,108] ][108,109] ;[109,110] ([111,112] class[112,117] {[118,119] [[121,122] name[122,132] .[132,133] name[133,136] ][136,137] ([137,138] )[138,139] {[140,141] }[141,142] }[143,144] )[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] string[159,165|160,164]="done" )[165,166] ;[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: ExpressionStatement[0,89]
    expression: AssignmentExpression[0,88] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="key"
      right: ObjectExpression[17,88]
        properties: Property[20,86] method kind="init"
          key: Identifier[20,28] name="toString"
          value: FunctionExpression[28,86]
            body: BlockStatement[31,86]
              body[0]: ExpressionStatement[35,65]
                expression: CallExpression[35,64]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: Literal[47,63] value="key conversion" raw="\"key conversion\""
              body[1]: ReturnStatement[68,83]
                argument: Literal[75,82] value="field" raw="\"field\""
  body[1]: ExpressionStatement[90,110]
    expression: MemberExpression[90,109] computed
      object: ArrayExpression[90,92]
      property: MemberExpression[94,108]
        object: Identifier[94,104] name="globalThis"
        property: Identifier[105,108] name="key"
  body[2]: ExpressionStatement[111,146]
    expression: ClassExpression[112,144]
      body: ClassBody[118,144]
        body: MethodDefinition[121,142] computed kind="method"
          key: MemberExpression[122,136]
            object: Identifier[122,132] name="globalThis"
            property: Identifier[133,136] name="key"
          value: FunctionExpression[137,142]
            body: BlockStatement[140,142]
  body[3]: ExpressionStatement[147,167]
    expression: CallExpression[147,166]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments: Literal[159,165] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
globalThis.key = {
  toString() {
    console.log("key conversion");
    return "field";
  },
};
[][globalThis.key];
(
  class {
    [globalThis.key]() {}
  }
);
console.log("done");
```

## prints {"mode":"minify"}: code

```
globalThis.key={toString(){console.log("key conversion");return"field"}};[][globalThis.key];(class{[globalThis.key](){}});console.log("done");
```

## prints {"mode":"minify","module":true,"compress":{"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
globalThis.key={toString:()=>(console.log("key conversion"),"field")},[][globalThis.key],class{[globalThis.key](){}},console.log("done");
```

## prints {"mode":"copy"}: code

```
globalThis.key = {
	toString() {
		console.log("key conversion");
		return "field";
	}
};
[] [globalThis.key];
(class {
	[globalThis.key]() {}
});
console.log("done");

```
