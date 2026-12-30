## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,29] .[29,30] name[30,39] ,[39,40] string[41,46|42,45]="add" ,[46,47] {[48,49] name[50,53] ([53,54] )[54,55] {[56,57] throw[58,63] new[64,67] name[68,73] ([73,74] string[74,79|75,78]="get" )[79,80] ;[80,81] }[82,83] }[84,85] )[85,86] ;[86,87] try[88,91] {[92,93] new[94,97] name[98,105] ([105,106] [[106,107] ][107,108] )[108,109] ;[109,110] name[111,121] .[121,122] name[122,128] =[129,130] string[131,135|132,134]="ok" ;[135,136] }[137,138] catch[139,144] {[145,146] name[147,157] .[157,158] name[158,164] =[165,166] string[167,175|168,174]="caught" ;[175,176] }[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: ExpressionStatement[0,87]
    expression: CallExpression[0,86]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,39]
        object: Identifier[22,29] name="WeakSet"
        property: Identifier[30,39] name="prototype"
      arguments[1]: Literal[41,46] value="add" raw="\"add\""
      arguments[2]: ObjectExpression[48,85]
        properties: Property[50,83] method kind="init"
          key: Identifier[50,53] name="get"
          value: FunctionExpression[53,83]
            body: BlockStatement[56,83]
              body: ThrowStatement[58,81]
                argument: NewExpression[64,80]
                  callee: Identifier[68,73] name="Error"
                  arguments: Literal[74,79] value="get" raw="\"get\""
  body[1]: TryStatement[88,178]
    block: BlockStatement[92,138]
      body[0]: ExpressionStatement[94,110]
        expression: NewExpression[94,109]
          callee: Identifier[98,105] name="WeakSet"
          arguments: ArrayExpression[106,108]
      body[1]: ExpressionStatement[111,136]
        expression: AssignmentExpression[111,135] operator="="
          left: MemberExpression[111,128]
            object: Identifier[111,121] name="globalThis"
            property: Identifier[122,128] name="result"
          right: Literal[131,135] value="ok" raw="\"ok\""
    handler: CatchClause[139,178]
      body: BlockStatement[145,178]
        body: ExpressionStatement[147,176]
          expression: AssignmentExpression[147,175] operator="="
            left: MemberExpression[147,164]
              object: Identifier[147,157] name="globalThis"
              property: Identifier[158,164] name="result"
            right: Literal[167,175] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  WeakSet.prototype,
  "add",
  {
    get() {
      throw new Error("get");
    },
  }
);
try {
  new WeakSet([]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(WeakSet.prototype,"add",{get(){throw new Error("get")}});try{new WeakSet([]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
Object.defineProperty(WeakSet.prototype,"add",{get(){throw Error("get")}});try{new WeakSet([]),globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(WeakSet.prototype, "add", { get() { throw new Error("get"); } });
try { new WeakSet([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
