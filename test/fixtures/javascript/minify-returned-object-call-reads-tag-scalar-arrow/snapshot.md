## tokenizes: tokens

```
try[0,3] {[4,5] ([7,8] ([8,9] )[9,10] =>[11,13] ([14,15] {[15,16] name[17,18] :[18,19] num[20,21] }[22,23] )[23,24] )[24,25] ([25,26] )[26,27] .[27,28] name[28,29] `[29,30] template[30,33] ${[33,35] name[35,42] .[42,43] name[43,46] ([46,47] string[47,61|48,60]="substitution" )[61,62] }[62,63] template[63,63] `[63,64] ;[64,65] }[66,67] catch[68,73] ([74,75] name[75,80] )[80,81] {[82,83] name[85,92] .[92,93] name[93,96] ([96,97] name[97,102] .[102,103] name[103,107] )[107,108] ;[108,109] }[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: TryStatement[0,111]
    block: BlockStatement[4,67]
      body: ExpressionStatement[7,65]
        expression: TaggedTemplateExpression[7,64]
          tag: MemberExpression[7,29]
            object: CallExpression[7,27]
              callee: ArrowFunctionExpression[8,24] expression
                body: ObjectExpression[15,23]
                  properties: Property[17,21] kind="init"
                    key: Identifier[17,18] name="a"
                    value: Literal[20,21] value=1 raw="1"
            property: Identifier[28,29] name="a"
          quasi: TemplateLiteral[29,64]
            quasis[0]: TemplateElement[30,33] value={"raw":"tag","cooked":"tag"}
            quasis[1]: TemplateElement[63,63] value={"raw":"","cooked":""} tail
            expressions: CallExpression[35,62]
              callee: MemberExpression[35,46]
                object: Identifier[35,42] name="console"
                property: Identifier[43,46] name="log"
              arguments: Literal[47,61] value="substitution" raw="\"substitution\""
    handler: CatchClause[68,111]
      param: Identifier[75,80] name="error"
      body: BlockStatement[82,111]
        body: ExpressionStatement[85,109]
          expression: CallExpression[85,108]
            callee: MemberExpression[85,96]
              object: Identifier[85,92] name="console"
              property: Identifier[93,96] name="log"
            arguments: MemberExpression[97,107]
              object: Identifier[97,102] name="error"
              property: Identifier[103,107] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  (() => ({ a: 1 }))().a`tag${console.log("substitution")}`;
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
try{(()=>({a:1}))().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
try{1`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
try{1`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
try{1`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
try{1`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
try {
	(() => ({ a: 1 }))().a`tag${console.log("substitution")}`;
} catch (error) {
	console.log(error.name);
}

```
