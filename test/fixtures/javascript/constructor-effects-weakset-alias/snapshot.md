## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,17] .[17,18] name[18,27] ;[27,28] name[29,30] .[30,31] name[31,34] =[35,36] num[37,38] ;[38,39] try[40,43] {[44,45] new[46,49] name[50,57] ([57,58] [[58,59] {[59,60] }[60,61] ][61,62] )[62,63] ;[63,64] name[65,75] .[75,76] name[76,82] =[83,84] string[85,89|86,88]="ok" ;[89,90] }[91,92] catch[93,98] {[99,100] name[101,111] .[111,112] name[112,118] =[119,120] string[121,129|122,128]="caught" ;[129,130] }[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,7] name="p"
      init: MemberExpression[10,27]
        object: Identifier[10,17] name="WeakSet"
        property: Identifier[18,27] name="prototype"
  body[1]: ExpressionStatement[29,39]
    expression: AssignmentExpression[29,38] operator="="
      left: MemberExpression[29,34]
        object: Identifier[29,30] name="p"
        property: Identifier[31,34] name="add"
      right: Literal[37,38] value=0 raw="0"
  body[2]: TryStatement[40,132]
    block: BlockStatement[44,92]
      body[0]: ExpressionStatement[46,64]
        expression: NewExpression[46,63]
          callee: Identifier[50,57] name="WeakSet"
          arguments: ArrayExpression[58,62]
            elements: ObjectExpression[59,61]
      body[1]: ExpressionStatement[65,90]
        expression: AssignmentExpression[65,89] operator="="
          left: MemberExpression[65,82]
            object: Identifier[65,75] name="globalThis"
            property: Identifier[76,82] name="result"
          right: Literal[85,89] value="ok" raw="\"ok\""
    handler: CatchClause[93,132]
      body: BlockStatement[99,132]
        body: ExpressionStatement[101,130]
          expression: AssignmentExpression[101,129] operator="="
            left: MemberExpression[101,118]
              object: Identifier[101,111] name="globalThis"
              property: Identifier[112,118] name="result"
            right: Literal[121,129] value="caught" raw="\"caught\""
```

## prints {"mode":"beautify"}: code

```
const p = WeakSet.prototype;
p.add = 0;
try {
  new WeakSet([{}]);
  globalThis.result = "ok";
} catch {
  globalThis.result = "caught";
}
```

## prints {"mode":"minify"}: code

```
const p=WeakSet.prototype;p.add=0;try{new WeakSet([{}]);globalThis.result="ok"}catch{globalThis.result="caught"}
```

## prints {"print":"jsMinify","ecma":2020}: code

```
const p=WeakSet.prototype;p.add=0;try{new WeakSet([{}]),globalThis.result=`ok`}catch{globalThis.result=`caught`}
```

## prints {"mode":"copy"}: code

```
const p = WeakSet.prototype; p.add = 0;
try { new WeakSet([{}]); globalThis.result = "ok"; }
catch { globalThis.result = "caught"; }

```
