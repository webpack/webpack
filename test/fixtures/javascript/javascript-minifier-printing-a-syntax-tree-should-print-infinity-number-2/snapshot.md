## tokenizes: tokens

```
try[0,3] {[3,4] name[4,12] ([12,13] )[13,14] }[14,15] catch[15,20] ([20,21] name[21,22] )[22,23] {[23,24] name[24,31] .[31,32] name[32,35] ([35,36] name[36,37] .[37,38] name[38,42] )[42,43] }[43,44] try[44,47] {[47,48] new[48,51] name[52,60] }[60,61] catch[61,66] ([66,67] name[67,68] )[68,69] {[69,70] name[70,77] .[77,78] name[78,81] ([81,82] name[82,83] .[83,84] name[84,88] )[88,89] }[89,90] name[90,97] .[97,98] name[98,101] ([101,102] name[102,110] .[110,111] name[111,119] ([119,120] )[120,121] ,[121,122] typeof[123,129] name[130,138] )[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: TryStatement[0,44]
    block: BlockStatement[3,15]
      body: ExpressionStatement[4,14]
        expression: CallExpression[4,14]
          callee: Identifier[4,12] name="Infinity"
    handler: CatchClause[15,44]
      param: Identifier[21,22] name="e"
      body: BlockStatement[23,44]
        body: ExpressionStatement[24,43]
          expression: CallExpression[24,43]
            callee: MemberExpression[24,35]
              object: Identifier[24,31] name="console"
              property: Identifier[32,35] name="log"
            arguments: MemberExpression[36,42]
              object: Identifier[36,37] name="e"
              property: Identifier[38,42] name="name"
  body[1]: TryStatement[44,90]
    block: BlockStatement[47,61]
      body: ExpressionStatement[48,60]
        expression: NewExpression[48,60]
          callee: Identifier[52,60] name="Infinity"
    handler: CatchClause[61,90]
      param: Identifier[67,68] name="e"
      body: BlockStatement[69,90]
        body: ExpressionStatement[70,89]
          expression: CallExpression[70,89]
            callee: MemberExpression[70,81]
              object: Identifier[70,77] name="console"
              property: Identifier[78,81] name="log"
            arguments: MemberExpression[82,88]
              object: Identifier[82,83] name="e"
              property: Identifier[84,88] name="name"
  body[2]: ExpressionStatement[90,139]
    expression: CallExpression[90,139]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments[0]: CallExpression[102,121]
        callee: MemberExpression[102,119]
          object: Identifier[102,110] name="Infinity"
          property: Identifier[111,119] name="toString"
      arguments[1]: UnaryExpression[123,138] prefix operator="typeof"
        argument: Identifier[130,138] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
try {
  Infinity();
} catch (e) {
  console.log(e.name);
}
try {
  new Infinity();
} catch (e) {
  console.log(e.name);
}
console.log(Infinity.toString(), typeof Infinity);
```

## prints {"mode":"minify"}: code

```
try{Infinity()}catch(e){console.log(e.name)}try{new Infinity}catch(e){console.log(e.name)}console.log(Infinity.toString(),typeof Infinity);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
try{(1/0)()}catch(n){console.log(n.name)}try{new(1/0)}catch(n){console.log(n.name)}console.log("Infinity","number");
```

## prints {"mode":"copy"}: code

```
try{Infinity()}catch(e){console.log(e.name)}try{new Infinity}catch(e){console.log(e.name)}console.log(Infinity.toString(), typeof Infinity)
```
