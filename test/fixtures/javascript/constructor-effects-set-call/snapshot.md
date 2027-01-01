## tokenizes: tokens

```
name[0,3] .[3,4] name[4,13] .[13,14] name[14,17] =[18,19] function[20,28] ([29,30] )[30,31] {[32,33] throw[34,39] new[40,43] name[44,49] ([49,50] string[50,56|51,55]="call" )[56,57] ;[57,58] }[59,60] ;[60,61] try[62,65] {[66,67] new[68,71] name[72,75] ([75,76] [[76,77] {[77,78] }[78,79] ][79,80] )[80,81] ;[81,82] name[83,93] .[93,94] name[94,100] =[101,102] string[103,107|104,106]="ok" ;[107,108] }[109,110] catch[111,116] {[117,118] name[119,129] .[129,130] name[130,136] =[137,138] string[139,147|140,146]="caught" ;[147,148] }[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: ExpressionStatement[0,61]
    expression: AssignmentExpression[0,60] operator="="
      left: MemberExpression[0,17]
        object: MemberExpression[0,13]
          object: Identifier[0,3] name="Set"
          property: Identifier[4,13] name="prototype"
        property: Identifier[14,17] name="add"
      right: FunctionExpression[20,60]
        body: BlockStatement[32,60]
          body: ThrowStatement[34,58]
            argument: NewExpression[40,57]
              callee: Identifier[44,49] name="Error"
              arguments: Literal[50,56] value="call" raw="\"call\""
  body[1]: TryStatement[62,150]
    block: BlockStatement[66,110]
      body[0]: ExpressionStatement[68,82]
        expression: NewExpression[68,81]
          callee: Identifier[72,75] name="Set"
          arguments: ArrayExpression[76,80]
            elements: ObjectExpression[77,79]
      body[1]: ExpressionStatement[83,108]
        expression: AssignmentExpression[83,107] operator="="
          left: MemberExpression[83,100]
            object: Identifier[83,93] name="globalThis"
            property: Identifier[94,100] name="result"
          right: Literal[103,107] value="ok" raw="\"ok\""
    handler: CatchClause[111,150]
      body: BlockStatement[117,150]
        body: ExpressionStatement[119,148]
          expression: AssignmentExpression[119,147] operator="="
            left: MemberExpression[119,136]
              object: Identifier[119,129] name="globalThis"
              property: Identifier[130,136] name="result"
            right: Literal[139,147] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
Set.prototype.add = function () {
  throw new Error("call");
};
try {
  new Set([{}]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
Set.prototype.add=function(){throw new Error("call")};try{new Set([{}]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
Set.prototype.add=function(){throw Error(`call`)};try{new Set([{}]);globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
Set.prototype.add = function () { throw new Error("call"); };
try { new Set([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
