## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,13] .[13,14] name[14,23] ;[23,24] name[25,26] .[26,27] name[27,30] =[31,32] num[33,34] ;[34,35] try[36,39] {[40,41] new[42,45] name[46,49] ([49,50] [[50,51] {[51,52] }[52,53] ][53,54] )[54,55] ;[55,56] name[57,67] .[67,68] name[68,74] =[75,76] string[77,81|78,80]="ok" ;[81,82] }[83,84] catch[85,90] {[91,92] name[93,103] .[103,104] name[104,110] =[111,112] string[113,121|114,120]="caught" ;[121,122] }[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,7] name="p"
      init: MemberExpression[10,23]
        object: Identifier[10,13] name="Set"
        property: Identifier[14,23] name="prototype"
  body[1]: ExpressionStatement[25,35]
    expression: AssignmentExpression[25,34] operator="="
      left: MemberExpression[25,30]
        object: Identifier[25,26] name="p"
        property: Identifier[27,30] name="add"
      right: Literal[33,34] value=0 raw="0"
  body[2]: TryStatement[36,124]
    block: BlockStatement[40,84]
      body[0]: ExpressionStatement[42,56]
        expression: NewExpression[42,55]
          callee: Identifier[46,49] name="Set"
          arguments: ArrayExpression[50,54]
            elements: ObjectExpression[51,53]
      body[1]: ExpressionStatement[57,82]
        expression: AssignmentExpression[57,81] operator="="
          left: MemberExpression[57,74]
            object: Identifier[57,67] name="globalThis"
            property: Identifier[68,74] name="result"
          right: Literal[77,81] value="ok" raw="\"ok\""
    handler: CatchClause[85,124]
      body: BlockStatement[91,124]
        body: ExpressionStatement[93,122]
          expression: AssignmentExpression[93,121] operator="="
            left: MemberExpression[93,110]
              object: Identifier[93,103] name="globalThis"
              property: Identifier[104,110] name="result"
            right: Literal[113,121] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
const p = Set.prototype;
p.add = 0;
try {
  new Set([{}]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
const p=Set.prototype;p.add=0;try{new Set([{}]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
const p=Set.prototype;p.add=0;try{new Set([{}]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
const p = Set.prototype; p.add = 0;
try { new Set([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
