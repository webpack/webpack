## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] ,[19,20] name[21,28] ,[28,29] name[30,37] )[37,38] {[39,40] for[42,45] ([46,47] const[47,52] name[53,56] name[57,59] name[60,64] )[64,65] {[66,67] if[70,72] ([73,74] name[74,83] ([83,84] name[84,87] )[87,88] )[88,89] name[90,97] .[97,98] name[98,101] ([101,102] string[102,113|103,112]="available" ,[113,114] name[115,118] )[118,119] ;[119,120] }[122,123] function[125,133] name[134,143] ([143,144] name[144,147] )[147,148] {[149,150] return[153,159] name[160,167] &&[168,170] name[171,178] [[178,179] name[179,182] ][182,183] .[183,184] name[184,189] ==/!=/===/!==[190,193] name[194,203] ;[203,204] }[206,207] }[208,209] name[210,215] ([215,216] [[216,217] string[217,220|218,219]="a" ,[220,221] string[222,225|223,224]="b" ][225,226] ,[226,227] {[228,229] name[230,231] :[231,232] {[233,234] name[235,240] :[240,241] num[242,243] }[244,245] ,[245,246] name[247,248] :[248,249] {[250,251] }[251,252] }[253,254] ,[254,255] true[256,260] )[260,261] ;[261,262] name[263,268] ([268,269] [[269,270] string[270,279|271,278]="missing" ][279,280] ,[280,281] {[282,283] }[283,284] ,[284,285] false[286,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: FunctionDeclaration[0,209]
    id: Identifier[9,14] name="visit"
    params[0]: Identifier[15,19] name="keys"
    params[1]: Identifier[21,28] name="entries"
    params[2]: Identifier[30,37] name="enabled"
    body: BlockStatement[39,209]
      body[0]: ForOfStatement[42,123]
        left: VariableDeclaration[47,56] kind="const"
          declarations: VariableDeclarator[53,56]
            id: Identifier[53,56] name="key"
        right: Identifier[60,64] name="keys"
        body: BlockStatement[66,123]
          body: IfStatement[70,120]
            test: CallExpression[74,88]
              callee: Identifier[74,83] name="available"
              arguments: Identifier[84,87] name="key"
            consequent: ExpressionStatement[90,120]
              expression: CallExpression[90,119]
                callee: MemberExpression[90,101]
                  object: Identifier[90,97] name="console"
                  property: Identifier[98,101] name="log"
                arguments[0]: Literal[102,113] value="available" raw="\"available\""
                arguments[1]: Identifier[115,118] name="key"
      body[1]: FunctionDeclaration[125,207]
        id: Identifier[134,143] name="available"
        params: Identifier[144,147] name="key"
        body: BlockStatement[149,207]
          body: ReturnStatement[153,204]
            argument: LogicalExpression[160,203] operator="&&"
              left: Identifier[160,167] name="enabled"
              right: BinaryExpression[171,203] operator="!=="
                left: MemberExpression[171,189]
                  object: MemberExpression[171,183] computed
                    object: Identifier[171,178] name="entries"
                    property: Identifier[179,182] name="key"
                  property: Identifier[184,189] name="value"
                right: Identifier[194,203] name="undefined"
  body[1]: ExpressionStatement[210,262]
    expression: CallExpression[210,261]
      callee: Identifier[210,215] name="visit"
      arguments[0]: ArrayExpression[216,226]
        elements[0]: Literal[217,220] value="a" raw="\"a\""
        elements[1]: Literal[222,225] value="b" raw="\"b\""
      arguments[1]: ObjectExpression[228,254]
        properties[0]: Property[230,245] kind="init"
          key: Identifier[230,231] name="a"
          value: ObjectExpression[233,245]
            properties: Property[235,243] kind="init"
              key: Identifier[235,240] name="value"
              value: Literal[242,243] value=1 raw="1"
        properties[1]: Property[247,252] kind="init"
          key: Identifier[247,248] name="b"
          value: ObjectExpression[250,252]
      arguments[2]: Literal[256,260] value=true raw="true"
  body[2]: ExpressionStatement[263,293]
    expression: CallExpression[263,292]
      callee: Identifier[263,268] name="visit"
      arguments[0]: ArrayExpression[269,280]
        elements: Literal[270,279] value="missing" raw="\"missing\""
      arguments[1]: ObjectExpression[282,284]
      arguments[2]: Literal[286,291] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function visit(keys, entries, enabled) {
  for (const key of keys) {
    if (available(key)) console.log("available", key);
  }
  function available(key) {
    return enabled && entries[key].value !== undefined;
  }
}
visit(["a", "b"], { a: { value: 1 }, b: {} }, true);
visit(["missing"], {}, false);
```

## prints {"mode":"minify"}: code

```
function visit(keys,entries,enabled){for(const key of keys){if(available(key))console.log("available",key)}function available(key){return enabled&&entries[key].value!==undefined}}visit(["a","b"],{a:{value:1},b:{}},true);visit(["missing"],{},false);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
function visit(keys,entries,enabled){for(let key of keys)enabled&&entries[key].value!==void 0&&console.log("available",key)}visit(["a","b"],{a:{value:1},b:{}},!0),visit(["missing"],{},!1);
```

## prints {"mode":"copy"}: code

```
function visit(keys, entries, enabled) {
	for (const key of keys) {
		if (available(key)) console.log("available", key);
	}
	function available(key) {
		return enabled && entries[key].value !== undefined;
	}
}
visit(["a", "b"], { a: { value: 1 }, b: {} }, true);
visit(["missing"], {}, false);

```
