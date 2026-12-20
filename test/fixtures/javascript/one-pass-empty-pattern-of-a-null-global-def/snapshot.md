## tokenizes: tokens

```
try[0,3] {[4,5] ([7,8] function[8,16] ([17,18] )[18,19] {[20,21] const[24,29] {[30,31] }[31,32] =[33,34] name[35,41] ;[41,42] name[45,52] .[52,53] name[53,56] ([56,57] string[57,67|58,66]="no throw" )[67,68] ;[68,69] }[71,72] )[72,73] ([73,74] )[74,75] ;[75,76] }[77,78] catch[79,84] ([85,86] name[86,87] )[87,88] {[89,90] name[92,99] .[99,100] name[100,103] ([103,104] name[104,105] .[105,106] name[106,110] )[110,111] ;[111,112] }[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body: TryStatement[0,114]
    block: BlockStatement[4,78]
      body: ExpressionStatement[7,76]
        expression: CallExpression[7,75]
          callee: FunctionExpression[8,72]
            body: BlockStatement[20,72]
              body[0]: VariableDeclaration[24,42] kind="const"
                declarations: VariableDeclarator[30,41]
                  id: ObjectPattern[30,32]
                  init: Identifier[35,41] name="Object"
              body[1]: ExpressionStatement[45,69]
                expression: CallExpression[45,68]
                  callee: MemberExpression[45,56]
                    object: Identifier[45,52] name="console"
                    property: Identifier[53,56] name="log"
                  arguments: Literal[57,67] value="no throw" raw="\"no throw\""
    handler: CatchClause[79,114]
      param: Identifier[86,87] name="e"
      body: BlockStatement[89,114]
        body: ExpressionStatement[92,112]
          expression: CallExpression[92,111]
            callee: MemberExpression[92,103]
              object: Identifier[92,99] name="console"
              property: Identifier[100,103] name="log"
            arguments: MemberExpression[104,110]
              object: Identifier[104,105] name="e"
              property: Identifier[106,110] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  (
    function () {
      const {} = Object;
      console.log("no throw");
    }
  )();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{(function(){const{}=Object;console.log("no throw")})()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"global_defs":{"Object":null}},"mangle":false}: code

```
try{let{}=null;console.log("no throw")}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try {
	(function () {
		const {} = Object;
		console.log("no throw");
	})();
} catch (e) {
	console.log(e.name);
}

```
