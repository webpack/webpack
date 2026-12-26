## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] )[14,15] =>[16,18] {[19,20] name[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] return[38,44] ([45,46] name[46,51] )[51,52] =>[53,55] ([56,57] name[57,62] _=[63,65] name[66,71] )[71,72] ;[72,73] }[74,75] ;[75,76] function[77,85] name[86,92] ([92,93] )[93,94] {[95,96] name[98,101] name[102,107] =[108,109] num[110,111] ;[111,112] return[114,120] ([121,122] name[122,127] )[127,128] =>[129,131] ([132,133] name[133,138] _=[139,141] name[142,147] )[147,148] ;[148,149] }[150,151] class[152,157] name[158,165] {[166,167] name[169,172] =[173,174] name[175,179] ([179,180] )[180,181] ;[181,182] name[184,190] name[191,195] =[196,197] name[198,204] ([204,205] )[205,206] ;[206,207] }[208,209] const[210,215] name[216,217] =[218,219] new[220,223] name[224,231] ([231,232] )[232,233] ;[233,234] name[235,242] .[242,243] name[243,246] ([246,247] name[247,248] .[248,249] name[249,252] ([252,253] num[253,254] )[254,255] ,[255,256] new[257,260] name[261,268] ([268,269] )[269,270] .[270,271] name[271,274] ([274,275] num[275,276] )[276,277] ,[277,278] name[279,280] .[280,281] name[281,284] ([284,285] num[285,286] )[286,287] ,[287,288] name[289,296] .[296,297] name[297,301] ([301,302] num[302,303] )[303,304] )[304,305] ;[305,306] export[307,313] {[314,315] }[315,316] ;[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="const"
    declarations: VariableDeclarator[6,75]
      id: Identifier[6,10] name="make"
      init: ArrowFunctionExpression[13,75]
        body: BlockStatement[19,75]
          body[0]: VariableDeclaration[22,36] kind="let"
            declarations: VariableDeclarator[26,35]
              id: Identifier[26,31] name="value"
              init: Literal[34,35] value=0 raw="0"
          body[1]: ReturnStatement[38,73]
            argument: ArrowFunctionExpression[45,72] expression
              params: Identifier[46,51] name="delta"
              body: AssignmentExpression[57,71] operator="+="
                left: Identifier[57,62] name="value"
                right: Identifier[66,71] name="delta"
  body[1]: FunctionDeclaration[77,151]
    id: Identifier[86,92] name="create"
    body: BlockStatement[95,151]
      body[0]: VariableDeclaration[98,112] kind="let"
        declarations: VariableDeclarator[102,111]
          id: Identifier[102,107] name="value"
          init: Literal[110,111] value=1 raw="1"
      body[1]: ReturnStatement[114,149]
        argument: ArrowFunctionExpression[121,148] expression
          params: Identifier[122,127] name="delta"
          body: AssignmentExpression[133,147] operator="+="
            left: Identifier[133,138] name="value"
            right: Identifier[142,147] name="delta"
  body[2]: ClassDeclaration[152,209]
    id: Identifier[158,165] name="Counter"
    body: ClassBody[166,209]
      body[0]: PropertyDefinition[169,182]
        key: Identifier[169,172] name="add"
        value: CallExpression[175,181]
          callee: Identifier[175,179] name="make"
      body[1]: PropertyDefinition[184,207] static
        key: Identifier[191,195] name="next"
        value: CallExpression[198,206]
          callee: Identifier[198,204] name="create"
  body[3]: VariableDeclaration[210,234] kind="const"
    declarations: VariableDeclarator[216,233]
      id: Identifier[216,217] name="a"
      init: NewExpression[220,233]
        callee: Identifier[224,231] name="Counter"
  body[4]: ExpressionStatement[235,306]
    expression: CallExpression[235,305]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments[0]: CallExpression[247,255]
        callee: MemberExpression[247,252]
          object: Identifier[247,248] name="a"
          property: Identifier[249,252] name="add"
        arguments: Literal[253,254] value=1 raw="1"
      arguments[1]: CallExpression[257,277]
        callee: MemberExpression[257,274]
          object: NewExpression[257,270]
            callee: Identifier[261,268] name="Counter"
          property: Identifier[271,274] name="add"
        arguments: Literal[275,276] value=1 raw="1"
      arguments[2]: CallExpression[279,287]
        callee: MemberExpression[279,284]
          object: Identifier[279,280] name="a"
          property: Identifier[281,284] name="add"
        arguments: Literal[285,286] value=1 raw="1"
      arguments[3]: CallExpression[289,304]
        callee: MemberExpression[289,301]
          object: Identifier[289,296] name="Counter"
          property: Identifier[297,301] name="next"
        arguments: Literal[302,303] value=2 raw="2"
  body[5]: ExportNamedDeclaration[307,317]
```

## prints {"mode":"beautify"}: code

```
const make = () => {
  let value = 0;
  return (delta) => value += delta;
};
function create() {
  let value = 1;
  return (delta) => value += delta;
}
class Counter {
  add=make();
  static next=create();
}
const a = new Counter();
console.log(a.add(1), (new Counter()).add(1), a.add(1), Counter.next(2));
export {};
```

## prints {"mode":"minify"}: code

```
const make=()=>{let value=0;return delta=>value+=delta};function create(){let value=1;return delta=>value+=delta}class Counter{add=make();static next=create()}const a=new Counter;console.log(a.add(1),(new Counter).add(1),a.add(1),Counter.next(2));export{};
```

## prints {"mode":"minify","compress":{"unused":false,"arrows":false},"mangle":false,"module":true}: code

```
class Counter{add=(value=>delta=>value+=delta)(0);static next=function(value){return delta=>value+=delta}(1)}let a=new Counter;console.log(a.add(1),(new Counter).add(1),a.add(1),Counter.next(2));export{};
```

## prints {"mode":"copy"}: code

```
const make = () => {
	let value = 0;
	return (delta) => (value += delta);
};
function create() {
	let value = 1;
	return (delta) => (value += delta);
}
class Counter {
	add = make();
	static next = create();
}
const a = new Counter();
console.log(a.add(1), new Counter().add(1), a.add(1), Counter.next(2));
export {};

```
