## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] name[13,15] [[16,17] num[17,18] ,[18,19] num[20,21] ][21,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] name[39,40] )[40,41] ;[41,42] ([44,45] num[45,47] )[47,48] .[48,49] name[49,57] ([57,58] )[58,59] ;[59,60] }[61,62] for[63,66] ([67,68] const[68,73] name[74,75] name[76,78] [[79,80] num[80,81] ,[81,82] num[83,84] ][84,85] )[85,86] {[87,88] string[90,95|91,94]="abc" .[95,96] name[96,107] ([107,108] )[108,109] ;[109,110] name[112,119] .[119,120] name[120,123] ([123,124] name[124,125] )[125,126] ;[126,127] }[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ForOfStatement[0,62]
    left: VariableDeclaration[5,12] kind="const"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="x"
    right: ArrayExpression[16,22]
      elements[0]: Literal[17,18] value=1 raw="1"
      elements[1]: Literal[20,21] value=2 raw="2"
    body: BlockStatement[24,62]
      body[0]: ExpressionStatement[27,42]
        expression: CallExpression[27,41]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: Identifier[39,40] name="x"
      body[1]: ExpressionStatement[44,60]
        expression: CallExpression[44,59]
          callee: MemberExpression[44,57]
            object: Literal[45,47] value=38 raw="38"
            property: Identifier[49,57] name="toString"
  body[1]: ForOfStatement[63,129]
    left: VariableDeclaration[68,75] kind="const"
      declarations: VariableDeclarator[74,75]
        id: Identifier[74,75] name="x"
    right: ArrayExpression[79,85]
      elements[0]: Literal[80,81] value=3 raw="3"
      elements[1]: Literal[83,84] value=4 raw="4"
    body: BlockStatement[87,129]
      body[0]: ExpressionStatement[90,110]
        expression: CallExpression[90,109]
          callee: MemberExpression[90,107]
            object: Literal[90,95] value="abc" raw="\"abc\""
            property: Identifier[96,107] name="toUpperCase"
      body[1]: ExpressionStatement[112,127]
        expression: CallExpression[112,126]
          callee: MemberExpression[112,123]
            object: Identifier[112,119] name="console"
            property: Identifier[120,123] name="log"
          arguments: Identifier[124,125] name="x"
```

## prints {"mode":"beautify"}: code

```
for (const x of [1, 2]) {
  console.log(x);
  38..toString();
}
for (const x of [3, 4]) {
  "abc".toUpperCase();
  console.log(x);
}
```

## prints {"mode":"minify"}: code

```
for(const x of[1,2]){console.log(x);38..toString()}for(const x of[3,4]){"abc".toUpperCase();console.log(x)}
```

## prints {"mode":"minify","compress":{"side_effects":false},"sourceType":"script","mangle":false}: code

```
for(let x of[1,2])console.log(x),38..toString();for(let x of[3,4])"abc".toUpperCase(),console.log(x);
```

## prints {"mode":"copy"}: code

```
for (const x of [1, 2]) {
	console.log(x);
	(38).toString();
}
for (const x of [3, 4]) {
	"abc".toUpperCase();
	console.log(x);
}

```
