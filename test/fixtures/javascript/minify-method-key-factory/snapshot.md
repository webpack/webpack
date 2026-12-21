## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] ([16,17] )[17,18] =>[19,21] {[22,23] name[25,28] name[29,34] =[35,36] num[37,38] ;[38,39] return[41,47] ([48,49] )[49,50] =>[51,53] ++/--[54,56] name[56,61] ;[61,62] }[63,64] ;[64,65] class[66,71] name[72,81] {[82,83] name[85,90] =[91,92] new[93,96] class[97,102] {[103,104] [[107,108] name[108,115] ([115,116] )[116,117] ([117,118] )[118,119] ][119,120] ([120,121] )[121,122] {[123,124] return[125,131] num[132,134] ;[134,135] }[136,137] }[139,140] ([140,141] )[141,142] ;[142,143] }[144,145] for[146,149] ([150,151] name[151,154] name[155,160] =[161,162] num[163,164] ;[164,165] name[166,171] </>/<=/>=[172,173] num[174,175] ;[175,176] name[177,182] ++/--[182,184] )[184,185] name[186,193] .[193,194] name[194,197] ([197,198] new[198,201] name[202,211] ([211,212] )[212,213] .[213,214] name[214,219] [[219,220] num[220,221] ][221,222] ([222,223] )[223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="const"
    declarations: VariableDeclarator[6,64]
      id: Identifier[6,13] name="makeKey"
      init: ArrowFunctionExpression[16,64]
        body: BlockStatement[22,64]
          body[0]: VariableDeclaration[25,39] kind="let"
            declarations: VariableDeclarator[29,38]
              id: Identifier[29,34] name="count"
              init: Literal[37,38] value=0 raw="0"
          body[1]: ReturnStatement[41,62]
            argument: ArrowFunctionExpression[48,61] expression
              body: UpdateExpression[54,61] prefix operator="++"
                argument: Identifier[56,61] name="count"
  body[1]: ClassDeclaration[66,145]
    id: Identifier[72,81] name="Container"
    body: ClassBody[82,145]
      body: PropertyDefinition[85,143]
        key: Identifier[85,90] name="inner"
        value: NewExpression[93,142]
          callee: ClassExpression[97,140]
            body: ClassBody[103,140]
              body: MethodDefinition[107,137] computed kind="method"
                key: CallExpression[108,119]
                  callee: CallExpression[108,117]
                    callee: Identifier[108,115] name="makeKey"
                value: FunctionExpression[120,137]
                  body: BlockStatement[123,137]
                    body: ReturnStatement[125,135]
                      argument: Literal[132,134] value=42 raw="42"
  body[2]: ForStatement[146,226]
    init: VariableDeclaration[151,164] kind="let"
      declarations: VariableDeclarator[155,164]
        id: Identifier[155,160] name="index"
        init: Literal[163,164] value=0 raw="0"
    test: BinaryExpression[166,175] operator="<"
      left: Identifier[166,171] name="index"
      right: Literal[174,175] value=2 raw="2"
    update: UpdateExpression[177,184] operator="++"
      argument: Identifier[177,182] name="index"
    body: ExpressionStatement[186,226]
      expression: CallExpression[186,225]
        callee: MemberExpression[186,197]
          object: Identifier[186,193] name="console"
          property: Identifier[194,197] name="log"
        arguments: CallExpression[198,224]
          callee: MemberExpression[198,222] computed
            object: MemberExpression[198,219]
              object: NewExpression[198,213]
                callee: Identifier[202,211] name="Container"
              property: Identifier[214,219] name="inner"
            property: Literal[220,221] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const makeKey = () => {
  let count = 0;
  return () => ++count;
};
class Container {
  inner=new class {
    [makeKey()()]() {
      return 42;
    }
  }();
}
for (let index = 0; index < 2; index++) console.log(
  (new Container()).inner[1]()
);
```

## prints {"mode":"minify"}: code

```
const makeKey=()=>{let count=0;return()=>++count};class Container{inner=new class{[makeKey()()](){return 42}}}for(let index=0;index<2;index++)console.log((new Container).inner[1]());
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"unused":false},"module":true,"mangle":false}: code

```
let makeKey=()=>{let count=0;return()=>++count};class Container{inner=new class{[makeKey()()](){return 42}}}for(let index=0;index<2;index++)console.log((new Container).inner[1]());
```

## prints {"mode":"copy"}: code

```
const makeKey = () => {
	let count = 0;
	return () => ++count;
};
class Container {
	inner = new class {
		[makeKey()()]() { return 42; }
	}();
}
for (let index = 0; index < 2; index++) console.log(new Container().inner[1]());

```
