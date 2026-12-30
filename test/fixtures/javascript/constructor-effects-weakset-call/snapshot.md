## tokenizes: tokens

```
name[0,7] .[7,8] name[8,17] .[17,18] name[18,21] =[22,23] function[24,32] ([33,34] )[34,35] {[36,37] throw[38,43] new[44,47] name[48,53] ([53,54] string[54,60|55,59]="call" )[60,61] ;[61,62] }[63,64] ;[64,65] try[66,69] {[70,71] new[72,75] name[76,83] ([83,84] [[84,85] {[85,86] }[86,87] ][87,88] )[88,89] ;[89,90] name[91,101] .[101,102] name[102,108] =[109,110] string[111,115|112,114]="ok" ;[115,116] }[117,118] catch[119,124] {[125,126] name[127,137] .[137,138] name[138,144] =[145,146] string[147,155|148,154]="caught" ;[155,156] }[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: AssignmentExpression[0,64] operator="="
      left: MemberExpression[0,21]
        object: MemberExpression[0,17]
          object: Identifier[0,7] name="WeakSet"
          property: Identifier[8,17] name="prototype"
        property: Identifier[18,21] name="add"
      right: FunctionExpression[24,64]
        body: BlockStatement[36,64]
          body: ThrowStatement[38,62]
            argument: NewExpression[44,61]
              callee: Identifier[48,53] name="Error"
              arguments: Literal[54,60] value="call" raw="\"call\""
  body[1]: TryStatement[66,158]
    block: BlockStatement[70,118]
      body[0]: ExpressionStatement[72,90]
        expression: NewExpression[72,89]
          callee: Identifier[76,83] name="WeakSet"
          arguments: ArrayExpression[84,88]
            elements: ObjectExpression[85,87]
      body[1]: ExpressionStatement[91,116]
        expression: AssignmentExpression[91,115] operator="="
          left: MemberExpression[91,108]
            object: Identifier[91,101] name="globalThis"
            property: Identifier[102,108] name="result"
          right: Literal[111,115] value="ok" raw="\"ok\""
    handler: CatchClause[119,158]
      body: BlockStatement[125,158]
        body: ExpressionStatement[127,156]
          expression: AssignmentExpression[127,155] operator="="
            left: MemberExpression[127,144]
              object: Identifier[127,137] name="globalThis"
              property: Identifier[138,144] name="result"
            right: Literal[147,155] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
WeakSet.prototype.add = function () {
  throw new Error("call");
};
try {
  new WeakSet([{}]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
WeakSet.prototype.add=function(){throw new Error("call")};try{new WeakSet([{}]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
WeakSet.prototype.add=function(){throw Error(`call`)};try{new WeakSet([{}]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
WeakSet.prototype.add = function () { throw new Error("call"); };
try { new WeakSet([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
