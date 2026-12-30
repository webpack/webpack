## tokenizes: tokens

```
try[0,3] {[4,5] new[6,9] name[10,21] ([21,22] num[22,23] ,[23,24] {[25,26] name[27,40] :[40,41] {[42,43] name[44,51] ([51,52] )[52,53] {[54,55] throw[56,61] new[62,65] name[66,71] ([71,72] string[72,79|73,78]="value" )[79,80] ;[80,81] }[82,83] }[84,85] }[86,87] )[87,88] ;[88,89] name[90,100] .[100,101] name[101,107] =[108,109] string[110,114|111,113]="ok" ;[114,115] }[116,117] catch[118,123] ([124,125] name[125,130] )[130,131] {[132,133] name[134,144] .[144,145] name[145,151] =[152,153] name[154,159] .[159,160] name[160,164] ;[164,165] }[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body: TryStatement[0,167]
    block: BlockStatement[4,117]
      body[0]: ExpressionStatement[6,89]
        expression: NewExpression[6,88]
          callee: Identifier[10,21] name="ArrayBuffer"
          arguments[0]: Literal[22,23] value=4 raw="4"
          arguments[1]: ObjectExpression[25,87]
            properties: Property[27,85] kind="init"
              key: Identifier[27,40] name="maxByteLength"
              value: ObjectExpression[42,85]
                properties: Property[44,83] method kind="init"
                  key: Identifier[44,51] name="valueOf"
                  value: FunctionExpression[51,83]
                    body: BlockStatement[54,83]
                      body: ThrowStatement[56,81]
                        argument: NewExpression[62,80]
                          callee: Identifier[66,71] name="Error"
                          arguments: Literal[72,79] value="value" raw="\"value\""
      body[1]: ExpressionStatement[90,115]
        expression: AssignmentExpression[90,114] operator="="
          left: MemberExpression[90,107]
            object: Identifier[90,100] name="globalThis"
            property: Identifier[101,107] name="result"
          right: Literal[110,114] value="ok" raw="\"ok\""
    handler: CatchClause[118,167]
      param: Identifier[125,130] name="error"
      body: BlockStatement[132,167]
        body: ExpressionStatement[134,165]
          expression: AssignmentExpression[134,164] operator="="
            left: MemberExpression[134,151]
              object: Identifier[134,144] name="globalThis"
              property: Identifier[145,151] name="result"
            right: MemberExpression[154,164]
              object: Identifier[154,159] name="error"
              property: Identifier[160,164] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new ArrayBuffer(
    4,
    {
      maxByteLength: {
        valueOf() {
          throw new Error("value");
        },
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
try{new ArrayBuffer(4,{maxByteLength:{valueOf(){throw new Error("value")}}});globalThis.result="ok"}catch(error){globalThis.result=error.name}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
try{new ArrayBuffer(4,{maxByteLength:{valueOf(){throw Error(`value`)}}}),globalThis.result=`ok`}catch(e){globalThis.result=e.name}
```

## prints {"mode":"copy"}: code

```
try { new ArrayBuffer(4, { maxByteLength: { valueOf() { throw new Error("value"); } } }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }

```
