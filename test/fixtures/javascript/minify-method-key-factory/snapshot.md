## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] ([16,17] )[17,18] =>[19,21] {[22,23] name[25,28] name[29,34] =[35,36] num[37,38] ;[38,39] return[41,47] ([48,49] )[49,50] =>[51,53] ++/--[54,56] name[56,61] ;[61,62] }[63,64] ;[64,65] class[66,71] name[72,81] {[82,83] name[85,90] =[91,92] new[93,96] class[97,102] {[103,104] [[107,108] name[108,115] ([115,116] )[116,117] ][117,118] ([118,119] )[119,120] {[121,122] return[123,129] num[130,132] ;[132,133] }[134,135] }[137,138] ([138,139] )[139,140] ;[140,141] }[142,143] for[144,147] ([148,149] name[149,152] name[153,158] =[159,160] num[161,162] ;[162,163] name[164,169] </>/<=/>=[170,171] num[172,173] ;[173,174] name[175,180] ++/--[180,182] )[182,183] name[184,191] .[191,192] name[192,195] ([195,196] new[196,199] name[200,209] ([209,210] )[210,211] .[211,212] name[212,217] [[217,218] num[218,219] ][219,220] ([220,221] )[221,222] )[222,223] ;[223,224] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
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
  body[1]: ClassDeclaration[66,143]
    id: Identifier[72,81] name="Container"
    body: ClassBody[82,143]
      body: PropertyDefinition[85,141]
        key: Identifier[85,90] name="inner"
        value: NewExpression[93,140]
          callee: ClassExpression[97,138]
            body: ClassBody[103,138]
              body: MethodDefinition[107,135] computed kind="method"
                key: CallExpression[108,117]
                  callee: Identifier[108,115] name="makeKey"
                value: FunctionExpression[118,135]
                  body: BlockStatement[121,135]
                    body: ReturnStatement[123,133]
                      argument: Literal[130,132] value=42 raw="42"
  body[2]: ForStatement[144,224]
    init: VariableDeclaration[149,162] kind="let"
      declarations: VariableDeclarator[153,162]
        id: Identifier[153,158] name="index"
        init: Literal[161,162] value=0 raw="0"
    test: BinaryExpression[164,173] operator="<"
      left: Identifier[164,169] name="index"
      right: Literal[172,173] value=2 raw="2"
    update: UpdateExpression[175,182] operator="++"
      argument: Identifier[175,180] name="index"
    body: ExpressionStatement[184,224]
      expression: CallExpression[184,223]
        callee: MemberExpression[184,195]
          object: Identifier[184,191] name="console"
          property: Identifier[192,195] name="log"
        arguments: CallExpression[196,222]
          callee: MemberExpression[196,220] computed
            object: MemberExpression[196,217]
              object: NewExpression[196,211]
                callee: Identifier[200,209] name="Container"
              property: Identifier[212,217] name="inner"
            property: Literal[218,219] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const makeKey = () => {
  let count = 0;
  return () => ++count;
};
class Container {
  inner=new class {
    [makeKey()]() {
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
const makeKey=()=>{let count=0;return()=>++count};class Container{inner=new class{[makeKey()](){return 42}}}for(let index=0;index<2;index++)console.log((new Container).inner[1]());
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"unused":false},"module":true,"mangle":false}: code

```
class Container{inner=new class{[(()=>{let count=0;return()=>++count})()](){return 42}}}for(let index=0;index<2;index++)console.log((new Container).inner[1]());
```

## prints {"mode":"copy"}: code

```
const makeKey = () => {
	let count = 0;
	return () => ++count;
};
class Container {
	inner = new class {
		[makeKey()]() { return 42; }
	}();
}
for (let index = 0; index < 2; index++) console.log(new Container().inner[1]());

```
