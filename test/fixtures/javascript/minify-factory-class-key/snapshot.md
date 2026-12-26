## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] ([16,17] )[17,18] =>[19,21] {[22,23] name[25,28] name[29,34] =[35,36] num[37,38] ;[38,39] return[41,47] name[48,49] =>[50,52] name[53,58] _=[59,61] name[62,63] ;[63,64] }[65,66] ;[66,67] new[68,71] ([72,73] class[73,78] {[79,80] [[82,83] name[83,90] ([90,91] )[91,92] ][92,93] ([93,94] )[94,95] {[96,97] }[97,98] name[100,111] ([111,112] )[112,113] {[114,115] name[118,125] .[125,126] name[126,129] ([129,130] name[130,136] .[136,137] name[137,156] ([156,157] name[157,163] .[163,164] name[164,178] ([178,179] this[179,183] )[183,184] )[184,185] .[185,186] name[186,192] )[192,193] ;[193,194] }[196,197] }[198,199] )[199,200] ([200,201] )[201,202] ;[202,203] export[204,210] {[211,212] }[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,13] name="counter"
      init: ArrowFunctionExpression[16,66]
        body: BlockStatement[22,66]
          body[0]: VariableDeclaration[25,39] kind="let"
            declarations: VariableDeclarator[29,38]
              id: Identifier[29,34] name="total"
              init: Literal[37,38] value=0 raw="0"
          body[1]: ReturnStatement[41,64]
            argument: ArrowFunctionExpression[48,63] expression
              params: Identifier[48,49] name="n"
              body: AssignmentExpression[53,63] operator="+="
                left: Identifier[53,58] name="total"
                right: Identifier[62,63] name="n"
  body[1]: ExpressionStatement[68,203]
    expression: NewExpression[68,202]
      callee: ClassExpression[73,199]
        body: ClassBody[79,199]
          body[0]: MethodDefinition[82,98] computed kind="method"
            key: CallExpression[83,92]
              callee: Identifier[83,90] name="counter"
            value: FunctionExpression[93,98]
              body: BlockStatement[96,98]
          body[1]: MethodDefinition[100,197] kind="constructor"
            key: Identifier[100,111] name="constructor"
            value: FunctionExpression[111,197]
              body: BlockStatement[114,197]
                body: ExpressionStatement[118,194]
                  expression: CallExpression[118,193]
                    callee: MemberExpression[118,129]
                      object: Identifier[118,125] name="console"
                      property: Identifier[126,129] name="log"
                    arguments: MemberExpression[130,192]
                      object: CallExpression[130,185]
                        callee: MemberExpression[130,156]
                          object: Identifier[130,136] name="Object"
                          property: Identifier[137,156] name="getOwnPropertyNames"
                        arguments: CallExpression[157,184]
                          callee: MemberExpression[157,178]
                            object: Identifier[157,163] name="Object"
                            property: Identifier[164,178] name="getPrototypeOf"
                          arguments: ThisExpression[179,183]
                      property: Identifier[186,192] name="length"
  body[2]: ExportNamedDeclaration[204,214]
```

## prints {"mode":"beautify"}: code

```
const counter = () => {
  let total = 0;
  return (n) => total += n;
};
new class {
  [counter()]() {}
  constructor() {
    console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(this)).length);
  }
}();
export {};
```

## prints {"mode":"minify"}: code

```
const counter=()=>{let total=0;return n=>total+=n};new class{[counter()](){}constructor(){console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(this)).length)}};export{};
```

## prints {"mode":"minify","compress":{"unused":false,"arrows":false},"mangle":false,"module":true}: code

```
new class{[(total=>n=>total+=n)(0)](){}constructor(){console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(this)).length)}};export{};
```

## prints {"mode":"copy"}: code

```
const counter = () => {
	let total = 0;
	return n => total += n;
};
new (class {
	[counter()]() {}
	constructor() {
		console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(this)).length);
	}
})();
export {};

```
