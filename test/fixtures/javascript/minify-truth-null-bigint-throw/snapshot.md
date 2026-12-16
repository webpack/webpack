## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] try[12,15] {[15,16] if[16,18] ([18,19] false[19,24] ?[24,25] null[25,29] :[29,30] num[30,32]=1n +/-[32,33] num[33,34] )[34,35] name[35,39] .[39,40] name[40,44] ([44,45] string[45,50|46,49]="bad" )[50,51] }[51,52] catch[52,57] ([57,58] name[58,63] )[63,64] {[64,65] name[65,69] .[69,70] name[70,74] ([74,75] name[75,80] .[80,81] name[81,85] )[85,86] }[86,87] name[87,94] .[94,95] name[95,98] ([98,99] name[99,103] .[103,104] name[104,113] ([113,114] name[114,118] )[118,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: TryStatement[12,87]
    block: BlockStatement[15,52]
      body: IfStatement[16,51]
        test: ConditionalExpression[19,34]
          test: Literal[19,24] value=false raw="false"
          consequent: Literal[25,29] raw="null"
          alternate: BinaryExpression[30,34] operator="+"
            left: Literal[30,32] value=1n raw="1n"
            right: Literal[33,34] value=1 raw="1"
        consequent: ExpressionStatement[35,51]
          expression: CallExpression[35,51]
            callee: MemberExpression[35,44]
              object: Identifier[35,39] name="seen"
              property: Identifier[40,44] name="push"
            arguments: Literal[45,50] value="bad" raw="\"bad\""
    handler: CatchClause[52,87]
      param: Identifier[58,63] name="error"
      body: BlockStatement[64,87]
        body: ExpressionStatement[65,86]
          expression: CallExpression[65,86]
            callee: MemberExpression[65,74]
              object: Identifier[65,69] name="seen"
              property: Identifier[70,74] name="push"
            arguments: MemberExpression[75,85]
              object: Identifier[75,80] name="error"
              property: Identifier[81,85] name="name"
  body[2]: ExpressionStatement[87,121]
    expression: CallExpression[87,120]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments: CallExpression[99,119]
        callee: MemberExpression[99,113]
          object: Identifier[99,103] name="JSON"
          property: Identifier[104,113] name="stringify"
        arguments: Identifier[114,118] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
try {
  if (false ? null : 1n + 1) seen.push("bad");
} catch (error) {
  seen.push(error.name);
}
console.log(JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
var seen=[];try{if(false?null:1n+1)seen.push("bad")}catch(error){seen.push(error.name)}console.log(JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[];try{1n+1&&seen.push(`bad`)}catch(error){seen.push(error.name)}console.log(JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
var seen=[];try{if(false?null:1n+1)seen.push("bad")}catch(error){seen.push(error.name)}console.log(JSON.stringify(seen));

```
