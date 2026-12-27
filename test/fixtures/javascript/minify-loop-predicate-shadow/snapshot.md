## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,22] )[22,23] {[24,25] for[27,30] ([31,32] const[32,37] name[38,41] name[42,44] [[45,46] string[46,51|47,50]="key" ][51,52] )[52,53] {[54,55] if[58,60] ([61,62] name[62,71] ([71,72] name[72,75] )[75,76] )[76,77] name[78,85] .[85,86] name[86,89] ([89,90] name[90,93] )[93,94] ;[94,95] const[98,103] name[104,111] =[112,113] {[114,115] }[115,116] ;[116,117] name[120,127] .[127,128] name[128,131] ([131,132] name[132,139] [[139,140] name[140,143] ][143,144] )[144,145] ;[145,146] }[148,149] function[151,159] name[160,169] ([169,170] name[170,173] )[173,174] {[175,176] return[179,185] name[186,193] &&[194,196] name[197,204] [[204,205] name[205,208] ][208,209] ==/!=/===/!==[210,213] name[214,223] ;[223,224] }[226,227] }[228,229] name[230,235] ([235,236] {[236,237] name[238,241] :[241,242] num[243,245] }[246,247] )[247,248] ;[248,249] end=250
```

## parses: tree

```
Program[0,250] sourceType="module"
  body[0]: FunctionDeclaration[0,229]
    id: Identifier[9,14] name="visit"
    params: Identifier[15,22] name="entries"
    body: BlockStatement[24,229]
      body[0]: ForOfStatement[27,149]
        left: VariableDeclaration[32,41] kind="const"
          declarations: VariableDeclarator[38,41]
            id: Identifier[38,41] name="key"
        right: ArrayExpression[45,52]
          elements: Literal[46,51] value="key" raw="\"key\""
        body: BlockStatement[54,149]
          body[0]: IfStatement[58,95]
            test: CallExpression[62,76]
              callee: Identifier[62,71] name="available"
              arguments: Identifier[72,75] name="key"
            consequent: ExpressionStatement[78,95]
              expression: CallExpression[78,94]
                callee: MemberExpression[78,89]
                  object: Identifier[78,85] name="console"
                  property: Identifier[86,89] name="log"
                arguments: Identifier[90,93] name="key"
          body[1]: VariableDeclaration[98,117] kind="const"
            declarations: VariableDeclarator[104,116]
              id: Identifier[104,111] name="entries"
              init: ObjectExpression[114,116]
          body[2]: ExpressionStatement[120,146]
            expression: CallExpression[120,145]
              callee: MemberExpression[120,131]
                object: Identifier[120,127] name="console"
                property: Identifier[128,131] name="log"
              arguments: MemberExpression[132,144] computed
                object: Identifier[132,139] name="entries"
                property: Identifier[140,143] name="key"
      body[1]: FunctionDeclaration[151,227]
        id: Identifier[160,169] name="available"
        params: Identifier[170,173] name="key"
        body: BlockStatement[175,227]
          body: ReturnStatement[179,224]
            argument: LogicalExpression[186,223] operator="&&"
              left: Identifier[186,193] name="entries"
              right: BinaryExpression[197,223] operator="!=="
                left: MemberExpression[197,209] computed
                  object: Identifier[197,204] name="entries"
                  property: Identifier[205,208] name="key"
                right: Identifier[214,223] name="undefined"
  body[1]: ExpressionStatement[230,249]
    expression: CallExpression[230,248]
      callee: Identifier[230,235] name="visit"
      arguments: ObjectExpression[236,247]
        properties: Property[238,245] kind="init"
          key: Identifier[238,241] name="key"
          value: Literal[243,245] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function visit(entries) {
  for (const key of ["key"]) {
    if (available(key)) console.log(key);
    const entries = {};
    console.log(entries[key]);
  }
  function available(key) {
    return entries && entries[key] !== undefined;
  }
}
visit({ key: 42 });
```

## prints {"mode":"minify"}: code

```
function visit(entries){for(const key of["key"]){if(available(key))console.log(key);const entries={};console.log(entries[key])}function available(key){return entries&&entries[key]!==undefined}}visit({key:42});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
!function(entries){for(let key of["key"])available(key)&&console.log(key),console.log({}[key]);function available(key){return entries&&entries[key]!==void 0}}({key:42});
```

## prints {"mode":"copy"}: code

```
function visit(entries) {
	for (const key of ["key"]) {
		if (available(key)) console.log(key);
		const entries = {};
		console.log(entries[key]);
	}
	function available(key) {
		return entries && entries[key] !== undefined;
	}
}
visit({ key: 42 });

```
