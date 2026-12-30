## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,17] .[17,18] name[18,27] ;[27,28] name[29,30] .[30,31] name[31,34] =[35,36] num[37,38] ;[38,39] try[40,43] {[44,45] new[46,49] name[50,57] ([57,58] [[58,59] [[59,60] {[60,61] }[61,62] ,[62,63] num[64,65] ][65,66] ][66,67] )[67,68] ;[68,69] name[70,80] .[80,81] name[81,87] =[88,89] string[90,94|91,93]="ok" ;[94,95] }[96,97] catch[98,103] {[104,105] name[106,116] .[116,117] name[117,123] =[124,125] string[126,134|127,133]="caught" ;[134,135] }[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,7] name="p"
      init: MemberExpression[10,27]
        object: Identifier[10,17] name="WeakMap"
        property: Identifier[18,27] name="prototype"
  body[1]: ExpressionStatement[29,39]
    expression: AssignmentExpression[29,38] operator="="
      left: MemberExpression[29,34]
        object: Identifier[29,30] name="p"
        property: Identifier[31,34] name="set"
      right: Literal[37,38] value=0 raw="0"
  body[2]: TryStatement[40,137]
    block: BlockStatement[44,97]
      body[0]: ExpressionStatement[46,69]
        expression: NewExpression[46,68]
          callee: Identifier[50,57] name="WeakMap"
          arguments: ArrayExpression[58,67]
            elements: ArrayExpression[59,66]
              elements[0]: ObjectExpression[60,62]
              elements[1]: Literal[64,65] value=1 raw="1"
      body[1]: ExpressionStatement[70,95]
        expression: AssignmentExpression[70,94] operator="="
          left: MemberExpression[70,87]
            object: Identifier[70,80] name="globalThis"
            property: Identifier[81,87] name="result"
          right: Literal[90,94] value="ok" raw="\"ok\""
    handler: CatchClause[98,137]
      body: BlockStatement[104,137]
        body: ExpressionStatement[106,135]
          expression: AssignmentExpression[106,134] operator="="
            left: MemberExpression[106,123]
              object: Identifier[106,116] name="globalThis"
              property: Identifier[117,123] name="result"
            right: Literal[126,134] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
const p = WeakMap.prototype;
p.set = 0;
try {
  new WeakMap([[{}, 1]]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
const p=WeakMap.prototype;p.set=0;try{new WeakMap([[{},1]]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
const p=WeakMap.prototype;p.set=0;try{new WeakMap([[{},1]]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
const p = WeakMap.prototype; p.set = 0;
try { new WeakMap([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
