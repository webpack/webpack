## tokenizes: tokens

```
name[0,3] .[3,4] name[4,13] .[13,14] name[14,17] =[18,19] function[20,28] ([29,30] )[30,31] {[32,33] throw[34,39] new[40,43] name[44,49] ([49,50] string[50,56|51,55]="call" )[56,57] ;[57,58] }[59,60] ;[60,61] try[62,65] {[66,67] new[68,71] name[72,75] ([75,76] [[76,77] [[77,78] {[78,79] }[79,80] ,[80,81] num[82,83] ][83,84] ][84,85] )[85,86] ;[86,87] name[88,98] .[98,99] name[99,105] =[106,107] string[108,112|109,111]="ok" ;[112,113] }[114,115] catch[116,121] {[122,123] name[124,134] .[134,135] name[135,141] =[142,143] string[144,152|145,151]="caught" ;[152,153] }[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ExpressionStatement[0,61]
    expression: AssignmentExpression[0,60] operator="="
      left: MemberExpression[0,17]
        object: MemberExpression[0,13]
          object: Identifier[0,3] name="Map"
          property: Identifier[4,13] name="prototype"
        property: Identifier[14,17] name="set"
      right: FunctionExpression[20,60]
        body: BlockStatement[32,60]
          body: ThrowStatement[34,58]
            argument: NewExpression[40,57]
              callee: Identifier[44,49] name="Error"
              arguments: Literal[50,56] value="call" raw="\"call\""
  body[1]: TryStatement[62,155]
    block: BlockStatement[66,115]
      body[0]: ExpressionStatement[68,87]
        expression: NewExpression[68,86]
          callee: Identifier[72,75] name="Map"
          arguments: ArrayExpression[76,85]
            elements: ArrayExpression[77,84]
              elements[0]: ObjectExpression[78,80]
              elements[1]: Literal[82,83] value=1 raw="1"
      body[1]: ExpressionStatement[88,113]
        expression: AssignmentExpression[88,112] operator="="
          left: MemberExpression[88,105]
            object: Identifier[88,98] name="globalThis"
            property: Identifier[99,105] name="result"
          right: Literal[108,112] value="ok" raw="\"ok\""
    handler: CatchClause[116,155]
      body: BlockStatement[122,155]
        body: ExpressionStatement[124,153]
          expression: AssignmentExpression[124,152] operator="="
            left: MemberExpression[124,141]
              object: Identifier[124,134] name="globalThis"
              property: Identifier[135,141] name="result"
            right: Literal[144,152] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
Map.prototype.set = function () {
  throw new Error("call");
};
try {
  new Map([[{}, 1]]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
Map.prototype.set=function(){throw new Error("call")};try{new Map([[{},1]]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
Map.prototype.set=function(){throw Error(`call`)};try{new Map([[{},1]]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
Map.prototype.set = function () { throw new Error("call"); };
try { new Map([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
