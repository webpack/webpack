## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,30] ([30,31] name[31,36] )[36,37] {[38,39] name[41,45] .[45,46] name[46,50] ([50,51] name[51,56] )[56,57] ;[57,58] return[60,66] {[67,68] name[69,73] }[74,75] ;[75,76] }[77,78] comment[79,157|81,157|79,81]// name[158,168] .[168,169] name[169,175] =[176,177] function[178,186] ([187,188] name[188,192] )[192,193] {[194,195] return[197,203] ([204,205] ([205,206] name[206,212] )[212,213] =>[214,216] {[217,218] const[221,226] name[227,232] =[233,234] ([235,236] ([236,237] name[237,241] )[241,242] =>[243,245] name[246,252] )[252,253] ([253,254] name[254,258] ([258,259] name[259,263] )[263,264] )[264,265] ;[265,266] return[269,275] name[276,281] .[281,282] name[282,286] ;[286,287] }[289,290] )[290,291] ([291,292] name[292,296] )[296,297] ;[297,298] }[299,300] ;[300,301] comment[302,329|304,329|302,304]// name[330,340] .[340,341] name[341,346] =[347,348] function[349,357] ([358,359] name[359,363] )[363,364] {[365,366] return[368,374] ([375,376] ([376,377] name[377,383] )[383,384] =>[385,387] {[388,389] const[392,397] name[398,402] =[403,404] ([405,406] name[406,410] )[410,411] =>[412,414] name[415,421] ;[421,422] return[425,431] name[432,436] ([436,437] name[437,441] ([441,442] name[442,446] )[446,447] )[447,448] .[448,449] name[449,453] ;[453,454] }[456,457] )[457,458] ([458,459] name[459,463] )[463,464] ;[464,465] }[466,467] ;[467,468] name[469,476] .[476,477] name[477,480] ([480,481] name[483,493] .[493,494] name[494,500] ([500,501] {[501,502] name[503,507] :[507,508] string[509,517|510,516]="folded" }[518,519] )[519,520] ,[520,521] name[523,533] .[533,534] name[534,539] ([539,540] {[540,541] name[542,546] :[546,547] string[548,555|549,554]="moved" }[556,557] )[557,558] ,[558,559] name[561,565] .[565,566] name[566,572] )[573,574] ;[574,575] end=576
```

## parses: tree

```
Program[0,576] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,78]
    id: Identifier[26,30] name="note"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,78]
      body[0]: ExpressionStatement[41,58]
        expression: CallExpression[41,57]
          callee: MemberExpression[41,50]
            object: Identifier[41,45] name="seen"
            property: Identifier[46,50] name="push"
          arguments: Identifier[51,56] name="value"
      body[1]: ReturnStatement[60,76]
        argument: ObjectExpression[67,75]
          properties: Property[69,73] shorthand kind="init"
            key: Identifier[69,73] name="seen"
            value: Identifier[69,73] name="seen"
  body[2]: ExpressionStatement[158,301]
    expression: AssignmentExpression[158,300] operator="="
      left: MemberExpression[158,175]
        object: Identifier[158,168] name="globalThis"
        property: Identifier[169,175] name="folded"
      right: FunctionExpression[178,300]
        params: Identifier[188,192] name="item"
        body: BlockStatement[194,300]
          body: ReturnStatement[197,298]
            argument: CallExpression[204,297]
              callee: ArrowFunctionExpression[205,290]
                params: Identifier[206,212] name="passed"
                body: BlockStatement[217,290]
                  body[0]: VariableDeclaration[221,266] kind="const"
                    declarations: VariableDeclarator[227,265]
                      id: Identifier[227,232] name="found"
                      init: CallExpression[235,265]
                        callee: ArrowFunctionExpression[236,252] expression
                          params: Identifier[237,241] name="item"
                          body: Identifier[246,252] name="passed"
                        arguments: CallExpression[254,264]
                          callee: Identifier[254,258] name="note"
                          arguments: Identifier[259,263] name="item"
                  body[1]: ReturnStatement[269,287]
                    argument: MemberExpression[276,286]
                      object: Identifier[276,281] name="found"
                      property: Identifier[282,286] name="name"
              arguments: Identifier[292,296] name="item"
  body[3]: ExpressionStatement[330,468]
    expression: AssignmentExpression[330,467] operator="="
      left: MemberExpression[330,346]
        object: Identifier[330,340] name="globalThis"
        property: Identifier[341,346] name="moved"
      right: FunctionExpression[349,467]
        params: Identifier[359,363] name="item"
        body: BlockStatement[365,467]
          body: ReturnStatement[368,465]
            argument: CallExpression[375,464]
              callee: ArrowFunctionExpression[376,457]
                params: Identifier[377,383] name="passed"
                body: BlockStatement[388,457]
                  body[0]: VariableDeclaration[392,422] kind="const"
                    declarations: VariableDeclarator[398,421]
                      id: Identifier[398,402] name="find"
                      init: ArrowFunctionExpression[405,421] expression
                        params: Identifier[406,410] name="item"
                        body: Identifier[415,421] name="passed"
                  body[1]: ReturnStatement[425,454]
                    argument: MemberExpression[432,453]
                      object: CallExpression[432,448]
                        callee: Identifier[432,436] name="find"
                        arguments: CallExpression[437,447]
                          callee: Identifier[437,441] name="note"
                          arguments: Identifier[442,446] name="item"
                      property: Identifier[449,453] name="name"
              arguments: Identifier[459,463] name="item"
  body[4]: ExpressionStatement[469,575]
    expression: CallExpression[469,574]
      callee: MemberExpression[469,480]
        object: Identifier[469,476] name="console"
        property: Identifier[477,480] name="log"
      arguments[0]: CallExpression[483,520]
        callee: MemberExpression[483,500]
          object: Identifier[483,493] name="globalThis"
          property: Identifier[494,500] name="folded"
        arguments: ObjectExpression[501,519]
          properties: Property[503,517] kind="init"
            key: Identifier[503,507] name="name"
            value: Literal[509,517] value="folded" raw="\"folded\""
      arguments[1]: CallExpression[523,558]
        callee: MemberExpression[523,539]
          object: Identifier[523,533] name="globalThis"
          property: Identifier[534,539] name="moved"
        arguments: ObjectExpression[540,557]
          properties: Property[542,555] kind="init"
            key: Identifier[542,546] name="name"
            value: Literal[548,555] value="moved" raw="\"moved\""
      arguments[2]: MemberExpression[561,572]
        object: Identifier[561,565] name="seen"
        property: Identifier[566,572] name="length"
```

## prints {"mode":"beautify"}: code

```
const seen = [];
function note(value) {
  seen.push(value);
  return { seen: seen };
}
globalThis.folded = function (item) {
  return (
    (passed) => {
      const found = ((item) => passed)(note(item));
      return found.name;
    }
  )(item);
};
globalThis.moved = function (item) {
  return (
    (passed) => {
      const find = (item) => passed;
      return find(note(item)).name;
    }
  )(item);
};
console.log(
  globalThis.folded({ name: "folded" }),
  globalThis.moved({ name: "moved" }),
  seen.length
);
```

## prints {"mode":"minify"}: code

```
const seen=[];function note(value){seen.push(value);return{seen:seen}}globalThis.folded=function(item){return(passed=>{const found=(item=>passed)(note(item));return found.name})(item)};globalThis.moved=function(item){return(passed=>{const find=item=>passed;return find(note(item)).name})(item)};console.log(globalThis.folded({name:"folded"}),globalThis.moved({name:"moved"}),seen.length);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
let seen=[];function note(value){return seen.push(value),{seen:seen}}globalThis.folded=function(item){return(passed=>(()=>passed)(note(item)).name)(item)},globalThis.moved=function(item){return(passed=>(()=>passed)(note(item)).name)(item)},console.log(globalThis.folded({name:"folded"}),globalThis.moved({name:"moved"}),seen.length);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
let seen=[];function note(e){return seen.push(e),{seen:seen}}globalThis.folded=function(e){return(n=>(e=>n)(note(e)).name)(e)},globalThis.moved=function(e){return(n=>(e=>n)(note(e)).name)(e)},console.log(globalThis.folded({name:"folded"}),globalThis.moved({name:"moved"}),seen.length);
```

## prints {"mode":"copy"}: code

```
const seen = [];
function note(value) {
	seen.push(value);
	return { seen };
}
// The function folded into the value returned hides the name `passed` prints.
globalThis.folded = function (item) {
	return ((passed) => {
		const found = ((item) => passed)(note(item));
		return found.name;
	})(item);
};
// So does one moved there.
globalThis.moved = function (item) {
	return ((passed) => {
		const find = (item) => passed;
		return find(note(item)).name;
	})(item);
};
console.log(
	globalThis.folded({ name: "folded" }),
	globalThis.moved({ name: "moved" }),
	seen.length
);

```
