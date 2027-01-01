## tokenizes: tokens

```
try[0,3] {[4,5] new[6,9] name[10,21] ([21,22] num[22,23] ,[23,24] {[25,26] name[27,30] name[31,44] ([44,45] )[45,46] {[47,48] throw[49,54] new[55,58] name[59,64] ([64,65] string[65,70|66,69]="get" )[70,71] ;[71,72] }[73,74] }[75,76] )[76,77] ;[77,78] name[79,89] .[89,90] name[90,96] =[97,98] string[99,103|100,102]="ok" ;[103,104] }[105,106] catch[107,112] ([113,114] name[114,119] )[119,120] {[121,122] name[123,133] .[133,134] name[134,140] =[141,142] name[143,148] .[148,149] name[149,153] ;[153,154] }[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body: TryStatement[0,156]
    block: BlockStatement[4,106]
      body[0]: ExpressionStatement[6,78]
        expression: NewExpression[6,77]
          callee: Identifier[10,21] name="ArrayBuffer"
          arguments[0]: Literal[22,23] value=4 raw="4"
          arguments[1]: ObjectExpression[25,76]
            properties: Property[27,74] kind="get"
              key: Identifier[31,44] name="maxByteLength"
              value: FunctionExpression[44,74]
                body: BlockStatement[47,74]
                  body: ThrowStatement[49,72]
                    argument: NewExpression[55,71]
                      callee: Identifier[59,64] name="Error"
                      arguments: Literal[65,70] value="get" raw="\"get\""
      body[1]: ExpressionStatement[79,104]
        expression: AssignmentExpression[79,103] operator="="
          left: MemberExpression[79,96]
            object: Identifier[79,89] name="globalThis"
            property: Identifier[90,96] name="result"
          right: Literal[99,103] value="ok" raw="\"ok\""
    handler: CatchClause[107,156]
      param: Identifier[114,119] name="error"
      body: BlockStatement[121,156]
        body: ExpressionStatement[123,154]
          expression: AssignmentExpression[123,153] operator="="
            left: MemberExpression[123,140]
              object: Identifier[123,133] name="globalThis"
              property: Identifier[134,140] name="result"
            right: MemberExpression[143,153]
              object: Identifier[143,148] name="error"
              property: Identifier[149,153] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new ArrayBuffer(
    4,
    {
      get maxByteLength() {
        throw new Error("get");
      },
    }
  );
  globalThis.result = "ok";
} catch (error) {
  globalThis.result = error.name;
}
```

## prints {"mode":"minify"}: code

```
try{new ArrayBuffer(4,{get maxByteLength(){throw new Error("get")}});globalThis.result="ok"}catch(error){globalThis.result=error.name}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
try{new ArrayBuffer(4,{get maxByteLength(){throw Error(`get`)}}),globalThis.result=`ok`}catch(a){globalThis.result=a.name}
```

## prints {"mode":"copy"}: code

```
try { new ArrayBuffer(4, { get maxByteLength() { throw new Error("get"); } }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }

```
