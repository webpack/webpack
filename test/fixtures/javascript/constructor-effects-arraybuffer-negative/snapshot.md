## tokenizes: tokens

```
try[0,3] {[4,5] new[6,9] name[10,21] ([21,22] num[22,23] ,[23,24] {[25,26] name[27,40] :[40,41] +/-[42,43] num[43,44] }[45,46] )[46,47] ;[47,48] name[49,59] .[59,60] name[60,66] =[67,68] string[69,73|70,72]="ok" ;[73,74] }[75,76] catch[77,82] ([83,84] name[84,89] )[89,90] {[91,92] name[93,103] .[103,104] name[104,110] =[111,112] name[113,118] .[118,119] name[119,123] ;[123,124] }[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: TryStatement[0,126]
    block: BlockStatement[4,76]
      body[0]: ExpressionStatement[6,48]
        expression: NewExpression[6,47]
          callee: Identifier[10,21] name="ArrayBuffer"
          arguments[0]: Literal[22,23] value=4 raw="4"
          arguments[1]: ObjectExpression[25,46]
            properties: Property[27,44] kind="init"
              key: Identifier[27,40] name="maxByteLength"
              value: UnaryExpression[42,44] prefix operator="-"
                argument: Literal[43,44] value=1 raw="1"
      body[1]: ExpressionStatement[49,74]
        expression: AssignmentExpression[49,73] operator="="
          left: MemberExpression[49,66]
            object: Identifier[49,59] name="globalThis"
            property: Identifier[60,66] name="result"
          right: Literal[69,73] value="ok" raw="\"ok\""
    handler: CatchClause[77,126]
      param: Identifier[84,89] name="error"
      body: BlockStatement[91,126]
        body: ExpressionStatement[93,124]
          expression: AssignmentExpression[93,123] operator="="
            left: MemberExpression[93,110]
              object: Identifier[93,103] name="globalThis"
              property: Identifier[104,110] name="result"
            right: MemberExpression[113,123]
              object: Identifier[113,118] name="error"
              property: Identifier[119,123] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new ArrayBuffer(4, { maxByteLength: -1 });
  globalThis.result = "ok";
} catch (error) {
  globalThis.result = error.name;
}
```

## prints {"mode":"minify"}: code

```
try{new ArrayBuffer(4,{maxByteLength:-1});globalThis.result="ok"}catch(error){globalThis.result=error.name}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
try{new ArrayBuffer(4,{maxByteLength:-1}),globalThis.result=`ok`}catch(e){globalThis.result=e.name}
```

## prints {"mode":"copy"}: code

```
try { new ArrayBuffer(4, { maxByteLength: -1 }); globalThis.result = "ok"; }
catch (error) { globalThis.result = error.name; }

```
