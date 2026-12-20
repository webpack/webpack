## tokenizes: tokens

```
comment[0,70|2,70|0,2]// comment[71,141|73,141|71,73]// const[142,147] name[148,152] =[153,154] ([155,156] )[156,157] =>[158,160] null[161,165] ;[165,166] const[167,172] name[173,177] =[178,179] ([180,181] )[181,182] =>[183,185] name[186,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,208] ([208,209] )[209,210] ==/!=/===/!==[211,214] name[215,219] ([219,220] )[220,221] )[221,222] ;[222,223] const[224,229] name[230,234] =[235,236] [[237,238] ][238,239] ;[239,240] const[241,246] name[247,253] =[254,255] ([256,257] )[257,258] =>[259,261] name[262,266] ;[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,286] ([286,287] )[287,288] ==/!=/===/!==[289,292] name[293,299] ([299,300] )[300,301] )[301,302] ;[302,303] function[304,312] name[313,319] ([319,320] )[320,321] {[322,323] const[325,330] name[331,334] =[335,336] {[337,338] }[338,339] ;[339,340] const[342,347] name[348,353] =[354,355] ([356,357] )[357,358] =>[359,361] name[362,365] ;[365,366] return[368,374] name[375,380] ([380,381] )[381,382] ==/!=/===/!==[383,386] name[387,392] ([392,393] )[393,394] ;[394,395] }[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[410,416] ([416,417] )[417,418] )[418,419] ;[419,420] name[421,424] name[425,430] =[431,432] {[433,434] }[434,435] ;[435,436] const[437,442] name[443,447] =[448,449] ([450,451] )[451,452] =>[453,455] name[456,461] ;[461,462] name[463,468] =[469,470] num[471,472] ;[472,473] name[474,481] .[481,482] name[482,485] ([485,486] name[486,490] ([490,491] )[491,492] ==/!=/===/!==[493,496] name[497,501] ([501,502] )[502,503] )[503,504] ;[504,505] end=506
```

## parses: tree

```
Program[0,506] sourceType="module"
  body[0]: VariableDeclaration[142,166] kind="const"
    declarations: VariableDeclarator[148,165]
      id: Identifier[148,152] name="made"
      init: ArrowFunctionExpression[155,165] expression
        body: Literal[161,165] raw="null"
  body[1]: VariableDeclaration[167,191] kind="const"
    declarations: VariableDeclarator[173,190]
      id: Identifier[173,177] name="pick"
      init: ArrowFunctionExpression[180,190] expression
        body: Identifier[186,190] name="made"
  body[2]: ExpressionStatement[192,223]
    expression: CallExpression[192,222]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments: BinaryExpression[204,221] operator="==="
        left: CallExpression[204,210]
          callee: Identifier[204,208] name="pick"
        right: CallExpression[215,221]
          callee: Identifier[215,219] name="pick"
  body[3]: VariableDeclaration[224,240] kind="const"
    declarations: VariableDeclarator[230,239]
      id: Identifier[230,234] name="list"
      init: ArrayExpression[237,239]
  body[4]: VariableDeclaration[241,267] kind="const"
    declarations: VariableDeclarator[247,266]
      id: Identifier[247,253] name="listed"
      init: ArrowFunctionExpression[256,266] expression
        body: Identifier[262,266] name="list"
  body[5]: ExpressionStatement[268,303]
    expression: CallExpression[268,302]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: BinaryExpression[280,301] operator="!=="
        left: CallExpression[280,288]
          callee: Identifier[280,286] name="listed"
        right: CallExpression[293,301]
          callee: Identifier[293,299] name="listed"
  body[6]: FunctionDeclaration[304,397]
    id: Identifier[313,319] name="scoped"
    body: BlockStatement[322,397]
      body[0]: VariableDeclaration[325,340] kind="const"
        declarations: VariableDeclarator[331,339]
          id: Identifier[331,334] name="box"
          init: ObjectExpression[337,339]
      body[1]: VariableDeclaration[342,366] kind="const"
        declarations: VariableDeclarator[348,365]
          id: Identifier[348,353] name="boxed"
          init: ArrowFunctionExpression[356,365] expression
            body: Identifier[362,365] name="box"
      body[2]: ReturnStatement[368,395]
        argument: BinaryExpression[375,394] operator="==="
          left: CallExpression[375,382]
            callee: Identifier[375,380] name="boxed"
          right: CallExpression[387,394]
            callee: Identifier[387,392] name="boxed"
  body[7]: ExpressionStatement[398,420]
    expression: CallExpression[398,419]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: CallExpression[410,418]
        callee: Identifier[410,416] name="scoped"
  body[8]: VariableDeclaration[421,436] kind="let"
    declarations: VariableDeclarator[425,435]
      id: Identifier[425,430] name="later"
      init: ObjectExpression[433,435]
  body[9]: VariableDeclaration[437,462] kind="const"
    declarations: VariableDeclarator[443,461]
      id: Identifier[443,447] name="read"
      init: ArrowFunctionExpression[450,461] expression
        body: Identifier[456,461] name="later"
  body[10]: ExpressionStatement[463,473]
    expression: AssignmentExpression[463,472] operator="="
      left: Identifier[463,468] name="later"
      right: Literal[471,472] value=1 raw="1"
  body[11]: ExpressionStatement[474,505]
    expression: CallExpression[474,504]
      callee: MemberExpression[474,485]
        object: Identifier[474,481] name="console"
        property: Identifier[482,485] name="log"
      arguments: BinaryExpression[486,503] operator="==="
        left: CallExpression[486,492]
          callee: Identifier[486,490] name="read"
        right: CallExpression[497,503]
          callee: Identifier[497,501] name="read"
```

## prints {"mode":"beautify"}: code

```
const made = () => null;
const pick = () => made;
console.log(pick() === pick());
const list = [];
const listed = () => list;
console.log(listed() !== listed());
function scoped() {
  const box = {};
  const boxed = () => box;
  return boxed() === boxed();
}
console.log(scoped());
let later = {};
const read = () => later;
later = 1;
console.log(read() === read());
```

## prints {"mode":"minify"}: code

```
const made=()=>null;const pick=()=>made;console.log(pick()===pick());const list=[];const listed=()=>list;console.log(listed()!==listed());function scoped(){const box={};const boxed=()=>box;return boxed()===boxed()}console.log(scoped());let later={};const read=()=>later;later=1;console.log(read()===read());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let made=()=>null,pick=()=>made;console.log(pick()==pick());let list=[],listed=()=>list;console.log(listed()!=listed()),console.log(function(){let box={},boxed=()=>box;return boxed()==boxed()}());let later={},read=()=>later;later=1,console.log(read()===read());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const made=()=>null,pick=()=>made;console.log(pick()==pick());const list=[],listed=()=>list;console.log(listed()!=listed());function scoped(){let box={},boxed=()=>box;return boxed()==boxed()}console.log(scoped());let later={};const read=()=>later;later=1,console.log(read()===read());
```

## prints {"mode":"copy"}: code

```
// Calls returning a `const` set to a function, class, array or object
// compare loosely, as two objects do; a `let` written later does not.
const made = () => null;
const pick = () => made;
console.log(pick() === pick());
const list = [];
const listed = () => list;
console.log(listed() !== listed());
function scoped() {
	const box = {};
	const boxed = () => box;
	return boxed() === boxed();
}
console.log(scoped());
let later = {};
const read = () => later;
later = 1;
console.log(read() === read());

```
