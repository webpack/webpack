## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,25] .[25,26] name[26,35] ,[35,36] string[37,42|38,41]="add" ,[42,43] {[44,45] name[46,49] ([49,50] )[50,51] {[52,53] throw[54,59] new[60,63] name[64,69] ([69,70] string[70,75|71,74]="get" )[75,76] ;[76,77] }[78,79] }[80,81] )[81,82] ;[82,83] try[84,87] {[88,89] new[90,93] name[94,97] ([97,98] [[98,99] ][99,100] )[100,101] ;[101,102] name[103,113] .[113,114] name[114,120] =[121,122] string[123,127|124,126]="ok" ;[127,128] }[129,130] catch[131,136] {[137,138] name[139,149] .[149,150] name[150,156] =[157,158] string[159,167|160,166]="caught" ;[167,168] }[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: ExpressionStatement[0,83]
    expression: CallExpression[0,82]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,35]
        object: Identifier[22,25] name="Set"
        property: Identifier[26,35] name="prototype"
      arguments[1]: Literal[37,42] value="add" raw="\"add\""
      arguments[2]: ObjectExpression[44,81]
        properties: Property[46,79] method kind="init"
          key: Identifier[46,49] name="get"
          value: FunctionExpression[49,79]
            body: BlockStatement[52,79]
              body: ThrowStatement[54,77]
                argument: NewExpression[60,76]
                  callee: Identifier[64,69] name="Error"
                  arguments: Literal[70,75] value="get" raw="\"get\""
  body[1]: TryStatement[84,170]
    block: BlockStatement[88,130]
      body[0]: ExpressionStatement[90,102]
        expression: NewExpression[90,101]
          callee: Identifier[94,97] name="Set"
          arguments: ArrayExpression[98,100]
      body[1]: ExpressionStatement[103,128]
        expression: AssignmentExpression[103,127] operator="="
          left: MemberExpression[103,120]
            object: Identifier[103,113] name="globalThis"
            property: Identifier[114,120] name="result"
          right: Literal[123,127] value="ok" raw="\"ok\""
    handler: CatchClause[131,170]
      body: BlockStatement[137,170]
        body: ExpressionStatement[139,168]
          expression: AssignmentExpression[139,167] operator="="
            left: MemberExpression[139,156]
              object: Identifier[139,149] name="globalThis"
              property: Identifier[150,156] name="result"
            right: Literal[159,167] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Set.prototype,
  "add",
  {
    get() {
      throw new Error("get");
    },
  }
);
try {
  new Set([]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Set.prototype,"add",{get(){throw new Error("get")}});try{new Set([]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
Object.defineProperty(Set.prototype,"add",{get(){throw Error("get")}});try{new Set([]),globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Set.prototype, "add", { get() { throw new Error("get"); } });
try { new Set([]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
