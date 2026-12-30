## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] ([14,15] ([15,16] )[16,17] =>[18,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,42|37,41]="init" )[42,43] ;[43,44] name[46,49] name[50,55] ;[55,56] name[58,61] name[62,68] =[69,70] name[71,76] ;[76,77] var[79,82] name[83,89] =[90,91] class[92,97] extends[98,105] name[106,112] {[113,114] name[117,123] {[124,125] name[129,134] =[135,136] this[137,141] ;[141,142] }[145,146] name[149,155] {[156,157] name[161,166] =[167,168] name[169,174] ;[174,175] }[178,179] }[181,182] ;[182,183] return[185,191] ([192,193] name[193,199] =[200,201] name[202,207] )[207,208] ;[208,209] }[210,211] )[211,212] ([212,213] )[213,214] ;[214,215] name[216,223] .[223,224] name[224,227] ([227,228] new[228,231] name[232,237] ([237,238] )[238,239] instanceof[240,250] name[251,256] ,[256,257] name[258,263] ==/!=/===/!==[264,267] name[268,273] )[273,274] ;[274,275] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body[0]: VariableDeclaration[0,215] kind="const"
    declarations: VariableDeclarator[6,214]
      id: Identifier[6,11] name="Child"
      init: CallExpression[14,214]
        callee: ArrowFunctionExpression[15,211]
          body: BlockStatement[21,211]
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
            body[3]: VariableDeclaration[79,183] kind="var"
              declarations: VariableDeclarator[83,182]
                id: Identifier[83,89] name="Result"
                init: ClassExpression[92,182]
                  superClass: Identifier[106,112] name="parent"
                  body: ClassBody[113,182]
                    body[0]: StaticBlock[117,146]
                      body: ExpressionStatement[129,142]
                        expression: AssignmentExpression[129,141] operator="="
                          left: Identifier[129,134] name="saved"
                          right: ThisExpression[137,141]
                    body[1]: StaticBlock[149,179]
                      body: ExpressionStatement[161,175]
                        expression: AssignmentExpression[161,174] operator="="
                          left: Identifier[161,166] name="saved"
                          right: Identifier[169,174] name="Array"
            body[4]: ReturnStatement[185,209]
              argument: AssignmentExpression[193,207] operator="="
                left: Identifier[193,199] name="Result"
                right: Identifier[202,207] name="saved"
  body[1]: ExpressionStatement[216,275]
    expression: CallExpression[216,274]
      callee: MemberExpression[216,227]
        object: Identifier[216,223] name="console"
        property: Identifier[224,227] name="log"
      arguments[0]: BinaryExpression[228,256] operator="instanceof"
        left: NewExpression[228,239]
          callee: Identifier[232,237] name="Child"
        right: Identifier[251,256] name="Array"
      arguments[1]: BinaryExpression[258,273] operator="==="
        left: Identifier[258,263] name="Child"
        right: Identifier[268,273] name="Array"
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
          saved = Array;
        }
      };
      return Result = saved;
    }
  )();
console.log(new Child() instanceof Array, Child === Array);
```

## prints {"mode":"minify"}: code

```
const Child=(()=>{console.log("init");let saved;let parent=Array;var Result=class extends parent{static{saved=this}static{saved=Array}};return Result=saved})();console.log(new Child instanceof Array,Child===Array);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
const Child=(()=>{console.log("init");let e,s=Array;return class extends s{static{e=this}static{e=Array}},e})();console.log(new Child instanceof Array,Child===Array);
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
			saved = Array;
		}
	};
	return (Result = saved);
})();
console.log(new Child() instanceof Array, Child === Array);

```
