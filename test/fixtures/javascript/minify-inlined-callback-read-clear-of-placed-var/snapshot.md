## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] ([14,15] name[15,20] ,[20,21] name[22,28] ,[28,29] name[30,38] )[38,39] =>[40,42] {[43,44] const[46,51] name[52,56] =[57,58] name[59,65] ;[65,66] name[68,71] name[72,76] =[77,78] name[79,87] ([87,88] name[88,92] )[92,93] ;[93,94] const[96,101] name[102,106] =[107,108] name[109,114] ([114,115] name[115,120] ,[120,121] ([122,123] name[123,129] )[129,130] =>[131,133] name[134,138] )[138,139] ;[139,140] }[141,142] ;[142,143] function[144,152] name[153,158] ([158,159] name[159,165] ,[165,166] name[167,173] )[173,174] {[175,176] var[178,181] name[182,188] =[189,190] name[191,197] ([197,198] name[198,204] )[204,205] ;[205,206] return[208,214] [[215,216] name[216,222] +/-[223,224] name[225,231] ,[231,232] name[233,239] ][239,240] .[240,241] name[241,245] ([245,246] )[246,247] ;[247,248] }[249,250] name[251,261] .[261,262] name[262,265] =[266,267] ([268,269] name[269,274] ,[274,275] name[276,280] )[280,281] =>[282,284] {[285,286] name[288,291] name[292,297] =[298,299] name[300,305] ;[305,306] name[308,311] name[312,317] =[318,319] name[320,325] ;[325,326] const[328,333] name[334,340] =[341,342] name[343,348] ([348,349] name[349,354] ,[354,355] name[356,361] ,[361,362] ([363,364] name[364,367] )[367,368] =>[369,371] {[372,373] const[376,381] name[382,387] =[388,389] name[390,395] ;[395,396] return[399,405] name[406,410] ([410,411] name[411,414] +/-[415,416] name[417,422] )[422,423] ;[423,424] }[426,427] )[427,428] ;[428,429] name[431,438] .[438,439] name[439,442] ([442,443] name[443,449] )[449,450] ;[450,451] }[452,453] ;[453,454] name[455,465] .[465,466] name[466,470] =[471,472] function[473,481] ([482,483] name[483,488] )[488,489] {[490,491] }[491,492] ;[492,493] name[494,501] .[501,502] name[502,505] ([505,506] name[506,516] .[516,517] name[517,520] ([520,521] num[521,522] ,[522,523] ([524,525] name[525,528] )[528,529] =>[530,532] {[533,534] name[536,543] .[543,544] name[544,547] ([547,548] name[548,551] )[551,552] ;[552,553] return[555,561] name[562,565] ;[565,566] }[567,568] )[568,569] )[569,570] ;[570,571] end=572
```

## parses: tree

```
Program[0,572] sourceType="module"
  body[0]: VariableDeclaration[0,143] kind="const"
    declarations: VariableDeclarator[6,142]
      id: Identifier[6,11] name="outer"
      init: ArrowFunctionExpression[14,142]
        params[0]: Identifier[15,20] name="first"
        params[1]: Identifier[22,28] name="second"
        params[2]: Identifier[30,38] name="callback"
        body: BlockStatement[43,142]
          body[0]: VariableDeclaration[46,66] kind="const"
            declarations: VariableDeclarator[52,65]
              id: Identifier[52,56] name="kept"
              init: Identifier[59,65] name="second"
          body[1]: VariableDeclaration[68,94] kind="let"
            declarations: VariableDeclarator[72,93]
              id: Identifier[72,76] name="sent"
              init: CallExpression[79,93]
                callee: Identifier[79,87] name="callback"
                arguments: Identifier[88,92] name="kept"
          body[2]: VariableDeclaration[96,140] kind="const"
            declarations: VariableDeclarator[102,139]
              id: Identifier[102,106] name="read"
              init: CallExpression[109,139]
                callee: Identifier[109,114] name="inner"
                arguments[0]: Identifier[115,120] name="first"
                arguments[1]: ArrowFunctionExpression[122,138] expression
                  params: Identifier[123,129] name="unused"
                  body: Identifier[134,138] name="kept"
  body[1]: FunctionDeclaration[144,250]
    id: Identifier[153,158] name="inner"
    params[0]: Identifier[159,165] name="amount"
    params[1]: Identifier[167,173] name="reader"
    body: BlockStatement[175,250]
      body[0]: VariableDeclaration[178,206] kind="var"
        declarations: VariableDeclarator[182,205]
          id: Identifier[182,188] name="placed"
          init: CallExpression[191,205]
            callee: Identifier[191,197] name="reader"
            arguments: Identifier[198,204] name="amount"
      body[1]: ReturnStatement[208,248]
        argument: CallExpression[215,247]
          callee: MemberExpression[215,245]
            object: ArrayExpression[215,240]
              elements[0]: BinaryExpression[216,231] operator="+"
                left: Identifier[216,222] name="amount"
                right: Identifier[225,231] name="amount"
              elements[1]: Identifier[233,239] name="placed"
            property: Identifier[241,245] name="join"
  body[2]: ExpressionStatement[251,454]
    expression: AssignmentExpression[251,453] operator="="
      left: MemberExpression[251,265]
        object: Identifier[251,261] name="globalThis"
        property: Identifier[262,265] name="run"
      right: ArrowFunctionExpression[268,453]
        params[0]: Identifier[269,274] name="value"
        params[1]: Identifier[276,280] name="send"
        body: BlockStatement[285,453]
          body[0]: VariableDeclaration[288,306] kind="let"
            declarations: VariableDeclarator[292,305]
              id: Identifier[292,297] name="local"
              init: Identifier[300,305] name="value"
          body[1]: VariableDeclaration[308,326] kind="let"
            declarations: VariableDeclarator[312,325]
              id: Identifier[312,317] name="alias"
              init: Identifier[320,325] name="local"
          body[2]: VariableDeclaration[328,429] kind="const"
            declarations: VariableDeclarator[334,428]
              id: Identifier[334,340] name="result"
              init: CallExpression[343,428]
                callee: Identifier[343,348] name="outer"
                arguments[0]: Identifier[349,354] name="alias"
                arguments[1]: Identifier[356,361] name="local"
                arguments[2]: ArrowFunctionExpression[363,427]
                  params: Identifier[364,367] name="one"
                  body: BlockStatement[372,427]
                    body[0]: VariableDeclaration[376,396] kind="const"
                      declarations: VariableDeclarator[382,395]
                        id: Identifier[382,387] name="added"
                        init: Identifier[390,395] name="local"
                    body[1]: ReturnStatement[399,424]
                      argument: CallExpression[406,423]
                        callee: Identifier[406,410] name="send"
                        arguments: BinaryExpression[411,422] operator="+"
                          left: Identifier[411,414] name="one"
                          right: Identifier[417,422] name="value"
          body[3]: ExpressionStatement[431,451]
            expression: CallExpression[431,450]
              callee: MemberExpression[431,442]
                object: Identifier[431,438] name="console"
                property: Identifier[439,442] name="log"
              arguments: Identifier[443,449] name="result"
  body[3]: ExpressionStatement[455,493]
    expression: AssignmentExpression[455,492] operator="="
      left: MemberExpression[455,470]
        object: Identifier[455,465] name="globalThis"
        property: Identifier[466,470] name="last"
      right: FunctionExpression[473,492]
        params: Identifier[483,488] name="value"
        body: BlockStatement[490,492]
  body[4]: ExpressionStatement[494,571]
    expression: CallExpression[494,570]
      callee: MemberExpression[494,505]
        object: Identifier[494,501] name="console"
        property: Identifier[502,505] name="log"
      arguments: CallExpression[506,569]
        callee: MemberExpression[506,520]
          object: Identifier[506,516] name="globalThis"
          property: Identifier[517,520] name="run"
        arguments[0]: Literal[521,522] value=5 raw="5"
        arguments[1]: ArrowFunctionExpression[524,568]
          params: Identifier[525,528] name="sum"
          body: BlockStatement[533,568]
            body[0]: ExpressionStatement[536,553]
              expression: CallExpression[536,552]
                callee: MemberExpression[536,547]
                  object: Identifier[536,543] name="console"
                  property: Identifier[544,547] name="log"
                arguments: Identifier[548,551] name="sum"
            body[1]: ReturnStatement[555,566]
              argument: Identifier[562,565] name="sum"
```

## prints {"mode":"beautify"}: code

```
const outer = (first, second, callback) => {
  const kept = second;
  let sent = callback(kept);
  const read = inner(first, (unused) => kept);
};
function inner(amount, reader) {
  var placed = reader(amount);
  return [amount + amount, placed].join();
}
globalThis.run = (value, send) => {
  let local = value;
  let alias = local;
  const result =
    outer(
      alias,
      local,
      (one) => {
        const added = local;
        return send(one + value);
      }
    );
  console.log(result);
};
globalThis.last = function (value) {};
console.log(
  globalThis.run(5, (sum) => {
    console.log(sum);
    return sum;
  })
);
```

## prints {"mode":"minify"}: code

```
const outer=(first,second,callback)=>{const kept=second;let sent=callback(kept);const read=inner(first,unused=>kept)};function inner(amount,reader){var placed=reader(amount);return[amount+amount,placed].join()}globalThis.run=(value,send)=>{let local=value;let alias=local;const result=outer(alias,local,one=>{const added=local;return send(one+value)});console.log(result)};globalThis.last=function(value){};console.log(globalThis.run(5,sum=>{console.log(sum);return sum}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.run=(value,send)=>{console.log(((first,second)=>{send(second+value);var placed=second;[first+first,placed].join()})(value,value))},globalThis.last=function(value){},console.log(globalThis.run(5,sum=>(console.log(sum),sum)));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.run=(a,t)=>{console.log(((e,l)=>{t(l+a);var o=l;[e+e,o].join()})(a,a))},globalThis.last=function(e){},console.log(globalThis.run(5,e=>(console.log(e),e)));
```

## prints {"mode":"copy"}: code

```
const outer = (first, second, callback) => {
	const kept = second;
	let sent = callback(kept);
	const read = inner(first, (unused) => kept);
};
function inner(amount, reader) {
	var placed = reader(amount);
	return [amount + amount, placed].join();
}
globalThis.run = (value, send) => {
	let local = value;
	let alias = local;
	const result = outer(alias, local, (one) => {
		const added = local;
		return send(one + value);
	});
	console.log(result);
};
globalThis.last = function (value) {};
console.log(globalThis.run(5, (sum) => {
	console.log(sum);
	return sum;
}));

```
