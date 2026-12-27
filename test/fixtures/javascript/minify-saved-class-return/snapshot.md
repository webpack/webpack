## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] ([14,15] ([15,16] )[16,17] =>[18,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,42|37,41]="init" )[42,43] ;[43,44] name[46,49] name[50,55] ;[55,56] name[58,61] name[62,68] =[69,70] name[71,76] ;[76,77] var[79,82] name[83,89] =[90,91] class[92,97] extends[98,105] name[106,112] {[113,114] name[117,123] {[124,125] name[129,134] =[135,136] this[137,141] ;[141,142] }[145,146] name[149,155] {[156,157] name[161,168] .[168,169] name[169,172] ([172,173] string[173,180|174,179]="ready" )[180,181] ;[181,182] }[185,186] }[188,189] ;[189,190] return[192,198] ([199,200] name[200,206] =[207,208] name[209,214] )[214,215] ;[215,216] }[217,218] )[218,219] ([219,220] )[220,221] ;[221,222] name[223,230] .[230,231] name[231,234] ([234,235] new[235,238] name[239,244] ([244,245] )[245,246] instanceof[247,257] name[258,263] ,[263,264] name[265,270] ==/!=/===/!==[271,274] name[275,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: VariableDeclaration[0,222] kind="const"
    declarations: VariableDeclarator[6,221]
      id: Identifier[6,11] name="Child"
      init: CallExpression[14,221]
        callee: ArrowFunctionExpression[15,218]
          body: BlockStatement[21,218]
            body[0]: ExpressionStatement[24,44]
              expression: CallExpression[24,43]
                callee: MemberExpression[24,35]
                  object: Identifier[24,31] name="console"
                  property: Identifier[32,35] name="log"
                arguments: Literal[36,42] value="init" raw="\"init\""
            body[1]: VariableDeclaration[46,56] kind="let"
              declarations: VariableDeclarator[50,55]
                id: Identifier[50,55] name="saved"
            body[2]: VariableDeclaration[58,77] kind="let"
              declarations: VariableDeclarator[62,76]
                id: Identifier[62,68] name="parent"
                init: Identifier[71,76] name="Array"
            body[3]: VariableDeclaration[79,190] kind="var"
              declarations: VariableDeclarator[83,189]
                id: Identifier[83,89] name="Result"
                init: ClassExpression[92,189]
                  superClass: Identifier[106,112] name="parent"
                  body: ClassBody[113,189]
                    body[0]: StaticBlock[117,146]
                      body: ExpressionStatement[129,142]
                        expression: AssignmentExpression[129,141] operator="="
                          left: Identifier[129,134] name="saved"
                          right: ThisExpression[137,141]
                    body[1]: StaticBlock[149,186]
                      body: ExpressionStatement[161,182]
                        expression: CallExpression[161,181]
                          callee: MemberExpression[161,172]
                            object: Identifier[161,168] name="console"
                            property: Identifier[169,172] name="log"
                          arguments: Literal[173,180] value="ready" raw="\"ready\""
            body[4]: ReturnStatement[192,216]
              argument: AssignmentExpression[200,214] operator="="
                left: Identifier[200,206] name="Result"
                right: Identifier[209,214] name="saved"
  body[1]: ExpressionStatement[223,282]
    expression: CallExpression[223,281]
      callee: MemberExpression[223,234]
        object: Identifier[223,230] name="console"
        property: Identifier[231,234] name="log"
      arguments[0]: BinaryExpression[235,263] operator="instanceof"
        left: NewExpression[235,246]
          callee: Identifier[239,244] name="Child"
        right: Identifier[258,263] name="Array"
      arguments[1]: BinaryExpression[265,280] operator="==="
        left: Identifier[265,270] name="Child"
        right: Identifier[275,280] name="Array"
```

## prints {"mode":"beautify"}: code

```
const Child =
  (
    () => {
      console.log("init");
      let saved;
      let parent = Array;
      var Result = class extends parent {
        static {
          saved = this;
        }
        static {
          console.log("ready");
        }
      };
      return Result = saved;
    }
  )();
console.log(new Child() instanceof Array, Child === Array);
```

## prints {"mode":"minify"}: code

```
const Child=(()=>{console.log("init");let saved;let parent=Array;var Result=class extends parent{static{saved=this}static{console.log("ready")}};return Result=saved})();console.log(new Child instanceof Array,Child===Array);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
const Child=(console.log("init"),class extends Array{static{console.log("ready")}});console.log(new Child instanceof Array,Child===Array);
```

## prints {"mode":"copy"}: code

```
const Child = (() => {
	console.log("init");
	let saved;
	let parent = Array;
	var Result = class extends parent {
		static {
			saved = this;
		}
		static {
			console.log("ready");
		}
	};
	return (Result = saved);
})();
console.log(new Child() instanceof Array, Child === Array);

```
