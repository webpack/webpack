## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,141|75,141|73,75]// const[142,147] name[148,151] =[152,153] [[154,155] ][155,156] ;[156,157] const[158,163] name[164,168] =[169,170] ([171,172] name[172,177] )[177,178] =>[179,181] {[182,183] name[185,188] .[188,189] name[189,193] ([193,194] name[194,199] )[199,200] ;[200,201] return[203,209] name[210,215] ;[215,216] }[217,218] ;[218,219] function[220,228] name[229,237] ([237,238] name[238,239] )[239,240] {[241,242] comment[244,264|246,262|244,246]/* var[266,269] name[270,276] =[277,278] name[279,283] ([283,284] num[284,285] )[285,286] ;[286,287] if[289,291] ([292,293] name[293,294] )[294,295] comment[296,314|298,312|296,298]/* var[315,318] name[319,324] =[325,326] name[327,331] ([331,332] num[332,333] )[333,334] ;[334,335] else[337,341] {[342,343] comment[346,363|348,361|346,348]/* var[366,369] name[370,375] =[376,377] name[378,382] ([382,383] num[383,384] )[384,385] ;[385,386] }[388,389] }[390,391] function[392,400] name[401,409] ([409,410] name[410,411] ,[411,412] name[413,414] )[414,415] {[416,417] if[419,421] ([422,423] name[423,424] )[424,425] comment[426,448|428,446|426,428]/* return[449,455] name[456,460] ([460,461] num[461,462] )[462,463] ;[463,464] return[466,472] name[473,474] ;[474,475] }[476,477] function[478,486] name[487,495] ([495,496] name[496,497] )[497,498] {[499,500] switch[502,508] ([509,510] name[510,511] )[511,512] {[513,514] case[517,521] num[522,523] :[523,524] comment[528,544|530,542|528,530]/* var[548,551] name[552,558] =[559,560] name[561,565] ([565,566] num[566,567] )[567,568] ;[568,569] default[572,579] :[579,580] name[584,588] ([588,589] num[589,590] )[590,591] ;[591,592] }[594,595] }[596,597] name[598,606] ([606,607] num[607,608] )[608,609] ;[609,610] name[611,619] ([619,620] num[620,621] )[621,622] ;[622,623] name[624,628] ([628,629] name[629,637] ([637,638] num[638,639] ,[639,640] num[641,642] )[642,643] )[643,644] ;[644,645] name[646,650] ([650,651] name[651,659] ([659,660] num[660,661] ,[661,662] num[663,664] )[664,665] )[665,666] ;[666,667] name[668,676] ([676,677] num[677,678] )[678,679] ;[679,680] name[681,688] .[688,689] name[689,692] ([692,693] name[693,696] .[696,697] name[697,701] ([701,702] )[702,703] )[703,704] ;[704,705] end=706
```

## parses: tree

```
Program[0,706] sourceType="module"
  body[0]: VariableDeclaration[142,157] kind="const"
    declarations: VariableDeclarator[148,156]
      id: Identifier[148,151] name="log"
      init: ArrayExpression[154,156]
  body[1]: VariableDeclaration[158,219] kind="const"
    declarations: VariableDeclarator[164,218]
      id: Identifier[164,168] name="note"
      init: ArrowFunctionExpression[171,218]
        params: Identifier[172,177] name="value"
        body: BlockStatement[182,218]
          body[0]: ExpressionStatement[185,201]
            expression: CallExpression[185,200]
              callee: MemberExpression[185,193]
                object: Identifier[185,188] name="log"
                property: Identifier[189,193] name="push"
              arguments: Identifier[194,199] name="value"
          body[1]: ReturnStatement[203,216]
            argument: Identifier[210,215] name="value"
  body[2]: FunctionDeclaration[220,391]
    id: Identifier[229,237] name="declared"
    params: Identifier[238,239] name="a"
    body: BlockStatement[241,391]
      body[0]: VariableDeclaration[266,287] kind="var"
        declarations: VariableDeclarator[270,286]
          id: Identifier[270,276] name="unread"
          init: CallExpression[279,286]
            callee: Identifier[279,283] name="note"
            arguments: Literal[284,285] value=1 raw="1"
      body[1]: IfStatement[289,389]
        test: Identifier[293,294] name="a"
        consequent: VariableDeclaration[315,335] kind="var"
          declarations: VariableDeclarator[319,334]
            id: Identifier[319,324] name="other"
            init: CallExpression[327,334]
              callee: Identifier[327,331] name="note"
              arguments: Literal[332,333] value=2 raw="2"
        alternate: BlockStatement[342,389]
          body: VariableDeclaration[366,386] kind="var"
            declarations: VariableDeclarator[370,385]
              id: Identifier[370,375] name="third"
              init: CallExpression[378,385]
                callee: Identifier[378,382] name="note"
                arguments: Literal[383,384] value=3 raw="3"
  body[3]: FunctionDeclaration[392,477]
    id: Identifier[401,409] name="returned"
    params[0]: Identifier[410,411] name="a"
    params[1]: Identifier[413,414] name="b"
    body: BlockStatement[416,477]
      body[0]: IfStatement[419,464]
        test: Identifier[423,424] name="a"
        consequent: ReturnStatement[449,464]
          argument: CallExpression[456,463]
            callee: Identifier[456,460] name="note"
            arguments: Literal[461,462] value=4 raw="4"
      body[1]: ReturnStatement[466,475]
        argument: Identifier[473,474] name="b"
  body[4]: FunctionDeclaration[478,597]
    id: Identifier[487,495] name="switched"
    params: Identifier[496,497] name="a"
    body: BlockStatement[499,597]
      body: SwitchStatement[502,595]
        discriminant: Identifier[510,511] name="a"
        cases[0]: SwitchCase[517,569]
          test: Literal[522,523] value=1 raw="1"
          consequent: VariableDeclaration[548,569] kind="var"
            declarations: VariableDeclarator[552,568]
              id: Identifier[552,558] name="unread"
              init: CallExpression[561,568]
                callee: Identifier[561,565] name="note"
                arguments: Literal[566,567] value=5 raw="5"
        cases[1]: SwitchCase[572,592]
          consequent: ExpressionStatement[584,592]
            expression: CallExpression[584,591]
              callee: Identifier[584,588] name="note"
              arguments: Literal[589,590] value=6 raw="6"
  body[5]: ExpressionStatement[598,610]
    expression: CallExpression[598,609]
      callee: Identifier[598,606] name="declared"
      arguments: Literal[607,608] value=0 raw="0"
  body[6]: ExpressionStatement[611,623]
    expression: CallExpression[611,622]
      callee: Identifier[611,619] name="declared"
      arguments: Literal[620,621] value=1 raw="1"
  body[7]: ExpressionStatement[624,645]
    expression: CallExpression[624,644]
      callee: Identifier[624,628] name="note"
      arguments: CallExpression[629,643]
        callee: Identifier[629,637] name="returned"
        arguments[0]: Literal[638,639] value=0 raw="0"
        arguments[1]: Literal[641,642] value=7 raw="7"
  body[8]: ExpressionStatement[646,667]
    expression: CallExpression[646,666]
      callee: Identifier[646,650] name="note"
      arguments: CallExpression[651,665]
        callee: Identifier[651,659] name="returned"
        arguments[0]: Literal[660,661] value=1 raw="1"
        arguments[1]: Literal[663,664] value=7 raw="7"
  body[9]: ExpressionStatement[668,680]
    expression: CallExpression[668,679]
      callee: Identifier[668,676] name="switched"
      arguments: Literal[677,678] value=1 raw="1"
  body[10]: ExpressionStatement[681,705]
    expression: CallExpression[681,704]
      callee: MemberExpression[681,692]
        object: Identifier[681,688] name="console"
        property: Identifier[689,692] name="log"
      arguments: CallExpression[693,703]
        callee: MemberExpression[693,701]
          object: Identifier[693,696] name="log"
          property: Identifier[697,701] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => {
  log.push(value);
  return value;
};
function declared(a) {
  var unread = note(1);
  if (a) var other = note(2); else {
    var third = note(3);
  }
}
function returned(a, b) {
  if (a) return note(4);
  return b;
}
function switched(a) {
  switch (a) {
    case 1:
      var unread = note(5);
    default:
      note(6);
  }
}
declared(0);
declared(1);
note(returned(0, 7));
note(returned(1, 7));
switched(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>{log.push(value);return value};function declared(a){var unread=note(1);if(a)var other=note(2);else{var third=note(3)}}function returned(a,b){if(a)return note(4);return b}function switched(a){switch(a){case 1:var unread=note(5);default:note(6)}}declared(0);declared(1);note(returned(0,7));note(returned(1,7));switched(1);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=e=>(log.push(e),e);function declared(e){
/*! in a function */
note(1);if(e)/*! as a branch */note(2);else{
/*! in a block */
note(3)}}function returned(e,n){if(e)/*! before a return */return note(4);return n}function switched(e){if(e===1)
/*! in a case */
note(5);note(6)}declared(0);declared(1);note(returned(0,7));note(returned(1,7));switched(1);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
const e=[],n=n=>(e.push(n),n);function o(e){
/*! in a function */
n(1);if(e)/*! as a branch */n(2);else{
/*! in a block */
n(3)}}function r(e,o){if(e)/*! before a return */return n(4);return o}function t(e){if(e===1)
/*! in a case */
n(5);n(6)}o(0),o(1),n(r(0,7)),n(r(1,7)),t(1),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A notice before a statement stays where that prints as another one: a
// declaration nothing reads as its value, a `return` a guard holds.
const log = [];
const note = (value) => {
	log.push(value);
	return value;
};
function declared(a) {
	/*! in a function */
	var unread = note(1);
	if (a) /*! as a branch */ var other = note(2);
	else {
		/*! in a block */
		var third = note(3);
	}
}
function returned(a, b) {
	if (a) /*! before a return */ return note(4);
	return b;
}
function switched(a) {
	switch (a) {
		case 1:
			/*! in a case */
			var unread = note(5);
		default:
			note(6);
	}
}
declared(0);
declared(1);
note(returned(0, 7));
note(returned(1, 7));
switched(1);
console.log(log.join());

```
