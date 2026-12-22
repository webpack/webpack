## tokenizes: tokens

```
try[0,3] {[4,5] name[7,14] .[14,15] name[15,18] ([18,19] typeof[19,25] name[26,31] ==/!=/===/!==[32,35] string[36,47|37,46]="undefined" )[47,48] ;[48,49] name[51,54] name[55,60] ;[60,61] }[62,63] catch[64,69] ([70,71] name[71,76] )[76,77] {[78,79] name[81,88] .[88,89] name[89,92] ([92,93] name[93,98] .[98,99] name[99,103] )[103,104] ;[104,105] }[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: TryStatement[0,107]
    block: BlockStatement[4,63]
      body[0]: ExpressionStatement[7,49]
        expression: CallExpression[7,48]
          callee: MemberExpression[7,18]
            object: Identifier[7,14] name="console"
            property: Identifier[15,18] name="log"
          arguments: BinaryExpression[19,47] operator="!=="
            left: UnaryExpression[19,31] prefix operator="typeof"
              argument: Identifier[26,31] name="value"
            right: Literal[36,47] value="undefined" raw="\"undefined\""
      body[1]: VariableDeclaration[51,61] kind="let"
        declarations: VariableDeclarator[55,60]
          id: Identifier[55,60] name="value"
    handler: CatchClause[64,107]
      param: Identifier[71,76] name="error"
      body: BlockStatement[78,107]
        body: ExpressionStatement[81,105]
          expression: CallExpression[81,104]
            callee: MemberExpression[81,92]
              object: Identifier[81,88] name="console"
              property: Identifier[89,92] name="log"
            arguments: MemberExpression[93,103]
              object: Identifier[93,98] name="error"
              property: Identifier[99,103] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  console.log(typeof value !== "undefined");
  let value;
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
try{console.log(typeof value!=="undefined");let value}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"ecma":2020,"sourceType":"script"}: code

```
try{console.log(e!==void 0);let e}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try {
	console.log(typeof value !== "undefined");
	let value;
} catch (error) {
	console.log(error.name);
}

```
