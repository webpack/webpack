## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,13] .[13,14] name[14,23] ;[23,24] name[25,26] .[26,27] name[27,30] =[31,32] num[33,34] ;[34,35] try[36,39] {[40,41] new[42,45] name[46,49] ([49,50] [[50,51] [[51,52] {[52,53] }[53,54] ,[54,55] num[56,57] ][57,58] ][58,59] )[59,60] ;[60,61] name[62,72] .[72,73] name[73,79] =[80,81] string[82,86|83,85]="ok" ;[86,87] }[88,89] catch[90,95] {[96,97] name[98,108] .[108,109] name[109,115] =[116,117] string[118,126|119,125]="caught" ;[126,127] }[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,7] name="p"
      init: MemberExpression[10,23]
        object: Identifier[10,13] name="Map"
        property: Identifier[14,23] name="prototype"
  body[1]: ExpressionStatement[25,35]
    expression: AssignmentExpression[25,34] operator="="
      left: MemberExpression[25,30]
        object: Identifier[25,26] name="p"
        property: Identifier[27,30] name="set"
      right: Literal[33,34] value=0 raw="0"
  body[2]: TryStatement[36,129]
    block: BlockStatement[40,89]
      body[0]: ExpressionStatement[42,61]
        expression: NewExpression[42,60]
          callee: Identifier[46,49] name="Map"
          arguments: ArrayExpression[50,59]
            elements: ArrayExpression[51,58]
              elements[0]: ObjectExpression[52,54]
              elements[1]: Literal[56,57] value=1 raw="1"
      body[1]: ExpressionStatement[62,87]
        expression: AssignmentExpression[62,86] operator="="
          left: MemberExpression[62,79]
            object: Identifier[62,72] name="globalThis"
            property: Identifier[73,79] name="result"
          right: Literal[82,86] value="ok" raw="\"ok\""
    handler: CatchClause[90,129]
      body: BlockStatement[96,129]
        body: ExpressionStatement[98,127]
          expression: AssignmentExpression[98,126] operator="="
            left: MemberExpression[98,115]
              object: Identifier[98,108] name="globalThis"
              property: Identifier[109,115] name="result"
            right: Literal[118,126] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
const p = Map.prototype;
p.set = 0;
try {
  new Map([[{}, 1]]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
const p=Map.prototype;p.set=0;try{new Map([[{},1]]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
const p=Map.prototype;p.set=0;try{new Map([[{},1]]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
const p = Map.prototype; p.set = 0;
try { new Map([[{}, 1]]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
