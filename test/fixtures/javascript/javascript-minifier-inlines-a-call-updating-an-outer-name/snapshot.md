## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[34,40] ++/--[41,43] name[43,48] ;[48,49] }[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,68] ([68,69] )[69,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,89] ([89,90] )[90,91] ,[91,92] name[93,97] ([97,98] )[98,99] )[99,100] ;[100,101] const[103,108] name[109,114] =[115,116] [[117,118] ][118,119] ;[119,120] for[121,124] ([125,126] const[126,131] name[132,136] name[137,139] [[140,141] string[141,144|142,143]="a" ,[144,145] string[146,149|147,148]="b" ][149,150] )[150,151] {[152,153] name[155,158] name[159,162] =[163,164] num[165,166] ;[166,167] const[169,174] name[175,179] =[180,181] ([182,183] )[183,184] =>[185,187] name[188,191] ++/--[191,193] ;[193,194] name[196,201] .[201,202] name[202,206] ([206,207] ([207,208] )[208,209] =>[210,212] [[213,214] name[214,218] ,[218,219] name[220,224] ([224,225] )[225,226] ,[226,227] name[228,232] ([232,233] )[233,234] ,[234,235] name[236,239] ][239,240] )[240,241] ;[241,242] }[243,244] name[245,252] .[252,253] name[253,256] ([256,257] name[257,262] [[262,263] num[263,264] ][264,265] ([265,266] )[266,267] ,[267,268] name[269,274] [[274,275] num[275,276] ][276,277] ([277,278] )[278,279] )[279,280] ;[280,281] ([283,284] name[284,289] =>[290,292] {[293,294] comment[296,354|298,354|296,298]// name[356,363] .[363,364] name[364,367] ([367,368] name[368,372] ([372,373] )[373,374] ,[374,375] name[376,381] )[381,382] ;[382,383] }[384,385] )[385,386] ([386,387] string[387,395|388,394]="hidden" )[395,396] ;[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[410,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,51]
    id: Identifier[24,28] name="next"
    body: BlockStatement[31,51]
      body: ReturnStatement[34,49]
        argument: UpdateExpression[41,48] prefix operator="++"
          argument: Identifier[43,48] name="count"
  body[2]: ExpressionStatement[52,72]
    expression: CallExpression[52,71]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[64,70]
        callee: Identifier[64,68] name="next"
  body[3]: ExpressionStatement[73,101]
    expression: CallExpression[73,100]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments[0]: CallExpression[85,91]
        callee: Identifier[85,89] name="next"
      arguments[1]: CallExpression[93,99]
        callee: Identifier[93,97] name="next"
  body[4]: VariableDeclaration[103,120] kind="const"
    declarations: VariableDeclarator[109,119]
      id: Identifier[109,114] name="later"
      init: ArrayExpression[117,119]
  body[5]: ForOfStatement[121,244]
    left: VariableDeclaration[126,136] kind="const"
      declarations: VariableDeclarator[132,136]
        id: Identifier[132,136] name="name"
    right: ArrayExpression[140,150]
      elements[0]: Literal[141,144] value="a" raw="\"a\""
      elements[1]: Literal[146,149] value="b" raw="\"b\""
    body: BlockStatement[152,244]
      body[0]: VariableDeclaration[155,167] kind="let"
        declarations: VariableDeclarator[159,166]
          id: Identifier[159,162] name="own"
          init: Literal[165,166] value=0 raw="0"
      body[1]: VariableDeclaration[169,194] kind="const"
        declarations: VariableDeclarator[175,193]
          id: Identifier[175,179] name="step"
          init: ArrowFunctionExpression[182,193] expression
            body: UpdateExpression[188,193] operator="++"
              argument: Identifier[188,191] name="own"
      body[2]: ExpressionStatement[196,242]
        expression: CallExpression[196,241]
          callee: MemberExpression[196,206]
            object: Identifier[196,201] name="later"
            property: Identifier[202,206] name="push"
          arguments: ArrowFunctionExpression[207,240] expression
            body: ArrayExpression[213,240]
              elements[0]: Identifier[214,218] name="name"
              elements[1]: CallExpression[220,226]
                callee: Identifier[220,224] name="step"
              elements[2]: CallExpression[228,234]
                callee: Identifier[228,232] name="step"
              elements[3]: Identifier[236,239] name="own"
  body[6]: ExpressionStatement[245,281]
    expression: CallExpression[245,280]
      callee: MemberExpression[245,256]
        object: Identifier[245,252] name="console"
        property: Identifier[253,256] name="log"
      arguments[0]: CallExpression[257,267]
        callee: MemberExpression[257,265] computed
          object: Identifier[257,262] name="later"
          property: Literal[263,264] value=0 raw="0"
      arguments[1]: CallExpression[269,279]
        callee: MemberExpression[269,277] computed
          object: Identifier[269,274] name="later"
          property: Literal[275,276] value=1 raw="1"
  body[7]: ExpressionStatement[283,397]
    expression: CallExpression[283,396]
      callee: ArrowFunctionExpression[284,385]
        params: Identifier[284,289] name="count"
        body: BlockStatement[293,385]
          body: ExpressionStatement[356,383]
            expression: CallExpression[356,382]
              callee: MemberExpression[356,367]
                object: Identifier[356,363] name="console"
                property: Identifier[364,367] name="log"
              arguments[0]: CallExpression[368,374]
                callee: Identifier[368,372] name="next"
              arguments[1]: Identifier[376,381] name="count"
      arguments: Literal[387,395] value="hidden" raw="\"hidden\""
  body[8]: ExpressionStatement[398,417]
    expression: CallExpression[398,416]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: Identifier[410,415] name="count"
```

## prints {"mode":"beautify"}: code

```
let count = 0;
function next() {
  return ++count;
}
console.log(next());
console.log(next(), next());

const later = [];
for (const name of ["a", "b"]) {
  let own = 0;
  const step = () => own++;
  later.push(() => [name, step(), step(), own]);
}
console.log(later[0](), later[1]());

(
  (count) => {
    console.log(next(), count);
  }
)("hidden");
console.log(count);
```

## prints {"mode":"minify"}: code

```
let count=0;function next(){return++count}console.log(next());console.log(next(),next());const later=[];for(const name of["a","b"]){let own=0;const step=()=>own++;later.push(()=>[name,step(),step(),own])}console.log(later[0](),later[1]());(count=>{console.log(next(),count)})("hidden");console.log(count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let count=0;function next(){return++count}console.log(next());console.log(next(),next());let later=[];for(let name of["a","b"]){let own=0;later.push(()=>[name,own++,own++,own])}console.log(later[0](),later[1]());console.log(next(),"hidden");console.log(count);
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
let count=0;function next(){return++count}console.log(next());console.log(next(),next());const later=[];for(let o of[`a`,`b`]){let n=0;later.push(()=>[o,n++,n++,n])}console.log(later[0](),later[1]());console.log(next(),`hidden`);console.log(count);
```

## prints {"mode":"copy"}: code

```
let count = 0;
function next() {
	return ++count;
}
console.log(next());
console.log(next(), next());

const later = [];
for (const name of ["a", "b"]) {
	let own = 0;
	const step = () => own++;
	later.push(() => [name, step(), step(), own]);
}
console.log(later[0](), later[1]());

(count => {
	// The parameter here hides the name the function updates.
	console.log(next(), count);
})("hidden");
console.log(count);

```
