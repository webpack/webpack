## tokenizes: tokens

```
name[0,7] .[7,8] name[8,17] .[17,18] name[18,21] =[22,23] function[24,32] ([33,34] )[34,35] {[36,37] throw[38,43] new[44,47] name[48,53] ([53,54] string[54,60|55,59]="call" )[60,61] ;[61,62] }[63,64] ;[64,65] try[66,69] {[70,71] new[72,75] name[76,83] ([83,84] [[84,85] [[85,86] {[86,87] }[87,88] ,[88,89] num[90,91] ][91,92] ][92,93] )[93,94] ;[94,95] name[96,106] .[106,107] name[107,113] =[114,115] string[116,120|117,119]="ok" ;[120,121] }[122,123] catch[124,129] {[130,131] name[132,142] .[142,143] name[143,149] =[150,151] string[152,160|153,159]="caught" ;[160,161] }[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: AssignmentExpression[0,64] operator="="
      left: MemberExpression[0,21]
        object: MemberExpression[0,17]
          object: Identifier[0,7] name="WeakMap"
          property: Identifier[8,17] name="prototype"
        property: Identifier[18,21] name="set"
      right: FunctionExpression[24,64]
        body: BlockStatement[36,64]
          body: ThrowStatement[38,62]
            argument: NewExpression[44,61]
              callee: Identifier[48,53] name="Error"
              arguments: Literal[54,60] value="call" raw="\"call\""
  body[1]: TryStatement[66,163]
    block: BlockStatement[70,123]
      body[0]: ExpressionStatement[72,95]
        expression: NewExpression[72,94]
          callee: Identifier[76,83] name="WeakMap"
          arguments: ArrayExpression[84,93]
            elements: ArrayExpression[85,92]
              elements[0]: ObjectExpression[86,88]
              elements[1]: Literal[90,91] value=1 raw="1"
      body[1]: ExpressionStatement[96,121]
        expression: AssignmentExpression[96,120] operator="="
          left: MemberExpression[96,113]
            object: Identifier[96,106] name="globalThis"
            property: Identifier[107,113] name="result"
          right: Literal[116,120] value="ok" raw="\"ok\""
    handler: CatchClause[124,163]
      body: BlockStatement[130,163]
        body: ExpressionStatement[132,161]
          expression: AssignmentExpression[132,160] operator="="
            left: MemberExpression[132,149]
              object: Identifier[132,142] name="globalThis"
              property: Identifier[143,149] name="result"
            right: Literal[152,160] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
WeakMap.prototype.set = function () {
  throw new Error("call");
};
try {
  new WeakMap([[{}, 1]]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
WeakMap.prototype.set=function(){throw new Error("call")};try{new WeakMap([[{},1]]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
WeakMap.prototype.set=function(){throw Error(`call`)};try{new WeakMap([[{},1]]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
WeakMap.prototype.set = function () { throw new Error("call"); };
try { new WeakMap([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
