## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] const[22,27] {[28,29] name[30,39] :[39,40] name[41,47] }[48,49] =[50,51] name[52,58] ;[58,59] name[61,67] .[67,68] name[68,82] ([82,83] name[83,89] ,[89,90] string[91,98|92,97]="added" ,[98,99] {[100,101] name[104,116] :[116,117] true[118,122] ,[122,123] name[126,129] ([129,130] )[130,131] {[132,133] name[137,144] .[144,145] name[145,148] ([148,149] string[149,157|150,156]="getter" )[157,158] ;[158,159] }[162,163] }[165,166] )[166,167] ;[167,168] const[170,175] {[176,177] name[178,183] }[184,185] =[186,187] {[188,189] }[189,190] ;[190,191] delete[193,199] name[200,206] .[206,207] name[207,212] ;[212,213] }[214,215] name[216,223] ([223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: FunctionDeclaration[0,215]
    id: Identifier[9,16] name="aliased"
    body: BlockStatement[19,215]
      body[0]: VariableDeclaration[22,59] kind="const"
        declarations: VariableDeclarator[28,58]
          id: ObjectPattern[28,49]
            properties: Property[30,47] kind="init"
              key: Identifier[30,39] name="prototype"
              value: Identifier[41,47] name="shared"
          init: Identifier[52,58] name="Object"
      body[1]: ExpressionStatement[61,168]
        expression: CallExpression[61,167]
          callee: MemberExpression[61,82]
            object: Identifier[61,67] name="Object"
            property: Identifier[68,82] name="defineProperty"
          arguments[0]: Identifier[83,89] name="shared"
          arguments[1]: Literal[91,98] value="added" raw="\"added\""
          arguments[2]: ObjectExpression[100,166]
            properties[0]: Property[104,122] kind="init"
              key: Identifier[104,116] name="configurable"
              value: Literal[118,122] value=true raw="true"
            properties[1]: Property[126,163] method kind="init"
              key: Identifier[126,129] name="get"
              value: FunctionExpression[129,163]
                body: BlockStatement[132,163]
                  body: ExpressionStatement[137,159]
                    expression: CallExpression[137,158]
                      callee: MemberExpression[137,148]
                        object: Identifier[137,144] name="console"
                        property: Identifier[145,148] name="log"
                      arguments: Literal[149,157] value="getter" raw="\"getter\""
      body[2]: VariableDeclaration[170,191] kind="const"
        declarations: VariableDeclarator[176,190]
          id: ObjectPattern[176,185]
            properties: Property[178,183] shorthand kind="init"
              key: Identifier[178,183] name="added"
              value: Identifier[178,183] name="added"
          init: ObjectExpression[188,190]
      body[3]: ExpressionStatement[193,213]
        expression: UnaryExpression[193,212] prefix operator="delete"
          argument: MemberExpression[200,212]
            object: Identifier[200,206] name="shared"
            property: Identifier[207,212] name="added"
  body[1]: ExpressionStatement[216,226]
    expression: CallExpression[216,225]
      callee: Identifier[216,223] name="aliased"
```

## prints {"mode":"beautify"}: code

```
function aliased() {
  const { prototype: shared } = Object;
  Object.defineProperty(
    shared,
    "added",
    {
      configurable: true,
      get() {
        console.log("getter");
      },
    }
  );
  const { added } = {};
  delete shared.added;
}
aliased();
```

## prints {"mode":"minify"}: code

```
function aliased(){const{prototype:shared}=Object;Object.defineProperty(shared,"added",{configurable:true,get(){console.log("getter")}});const{added}={};delete shared.added}aliased();
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
function aliased(){let{prototype:shared}=Object;Object.defineProperty(shared,"added",{configurable:!0,get(){console.log("getter")}});let{added}={};delete shared.added}aliased();
```

## prints {"mode":"copy"}: code

```
function aliased() {
	const { prototype: shared } = Object;
	Object.defineProperty(shared, "added", {
		configurable: true,
		get() {
			console.log("getter");
		}
	});
	const { added } = {};
	delete shared.added;
}
aliased();

```
