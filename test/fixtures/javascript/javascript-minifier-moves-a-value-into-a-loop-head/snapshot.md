## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,19] =>[20,22] {[23,24] name[26,33] .[33,34] name[34,37] ([37,38] string[38,46|39,45]="values" ,[46,47] name[48,52] )[52,53] ;[53,54] return[56,62] [[63,64] name[64,68] ,[68,69] name[70,74] +/-[75,76] num[77,78] ][78,79] ;[79,80] }[81,82] ;[82,83] ([85,86] ([86,87] )[87,88] =>[89,91] {[92,93] name[95,98] name[99,103] ;[103,104] name[106,110] =[111,112] name[113,119] ([119,120] num[120,121] )[121,122] ;[122,123] for[125,128] ([129,130] var[130,133] name[134,138] name[139,141] name[142,146] )[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,164] )[164,165] ;[165,166] }[167,168] )[168,169] ([169,170] )[170,171] ;[171,172] ([173,174] ([174,175] )[175,176] =>[177,179] {[180,181] name[183,186] name[187,193] ;[193,194] name[196,202] =[203,204] name[205,211] ([211,212] num[212,213] )[213,214] ;[214,215] for[217,220] ([221,222] var[222,225] name[226,229] in[230,232] name[233,239] )[239,240] name[241,248] .[248,249] name[249,252] ([252,253] name[253,256] )[256,257] ;[257,258] }[259,260] )[260,261] ([261,262] )[262,263] ;[263,264] ([265,266] ([266,267] )[267,268] =>[269,271] {[272,273] name[275,278] name[279,284] ;[284,285] name[287,292] =[293,294] name[295,301] ([301,302] num[302,303] )[303,304] ;[304,305] for[307,310] ([311,312] const[312,317] name[318,322] name[323,325] name[326,331] )[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,349] ,[349,350] name[351,356] .[356,357] name[357,363] )[363,364] ;[364,365] }[366,367] )[367,368] ([368,369] )[369,370] ;[370,371] comment[373,446|375,446|373,375]// name[447,457] .[457,458] name[458,459] =[460,461] num[462,463] ;[463,464] const[465,470] name[471,479] =[480,481] name[482,488] ([488,489] name[489,490] )[490,491] ;[491,492] for[493,496] ([497,498] name[498,501] name[502,503] name[504,506] name[507,515] )[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[529,530] )[530,531] ;[531,532] ([533,534] ([534,535] )[535,536] =>[537,539] {[540,541] var[543,546] name[547,553] =[554,555] name[556,562] ([562,563] name[563,564] )[564,565] ;[565,566] for[568,571] ([572,573] name[573,576] name[577,578] name[579,581] name[582,588] )[588,589] name[590,597] .[597,598] name[598,601] ([601,602] name[602,603] )[603,604] ;[604,605] var[607,610] name[611,615] =[616,617] name[618,624] ([624,625] name[625,626] )[626,627] ;[627,628] for[630,633] ([634,635] const[635,640] name[641,642] in[643,645] name[646,650] )[650,651] name[652,659] .[659,660] name[660,663] ([663,664] name[664,665] )[665,666] ;[666,667] }[668,669] )[669,670] ([670,671] )[671,672] ;[672,673] end=674
```

## parses: tree

```
Program[0,674] sourceType="module"
  body[0]: VariableDeclaration[0,83] kind="const"
    declarations: VariableDeclarator[6,82]
      id: Identifier[6,12] name="values"
      init: ArrowFunctionExpression[15,82]
        params: Identifier[15,19] name="seed"
        body: BlockStatement[23,82]
          body[0]: ExpressionStatement[26,54]
            expression: CallExpression[26,53]
              callee: MemberExpression[26,37]
                object: Identifier[26,33] name="console"
                property: Identifier[34,37] name="log"
              arguments[0]: Literal[38,46] value="values" raw="\"values\""
              arguments[1]: Identifier[48,52] name="seed"
          body[1]: ReturnStatement[56,80]
            argument: ArrayExpression[63,79]
              elements[0]: Identifier[64,68] name="seed"
              elements[1]: BinaryExpression[70,78] operator="+"
                left: Identifier[70,74] name="seed"
                right: Literal[77,78] value=1 raw="1"
  body[1]: ExpressionStatement[85,172]
    expression: CallExpression[85,171]
      callee: ArrowFunctionExpression[86,168]
        body: BlockStatement[92,168]
          body[0]: VariableDeclaration[95,104] kind="let"
            declarations: VariableDeclarator[99,103]
              id: Identifier[99,103] name="list"
          body[1]: ExpressionStatement[106,123]
            expression: AssignmentExpression[106,122] operator="="
              left: Identifier[106,110] name="list"
              right: CallExpression[113,122]
                callee: Identifier[113,119] name="values"
                arguments: Literal[120,121] value=1 raw="1"
          body[2]: ForOfStatement[125,166]
            left: VariableDeclaration[130,138] kind="var"
              declarations: VariableDeclarator[134,138]
                id: Identifier[134,138] name="item"
            right: Identifier[142,146] name="list"
            body: ExpressionStatement[148,166]
              expression: CallExpression[148,165]
                callee: MemberExpression[148,159]
                  object: Identifier[148,155] name="console"
                  property: Identifier[156,159] name="log"
                arguments: Identifier[160,164] name="item"
  body[2]: ExpressionStatement[173,264]
    expression: CallExpression[173,263]
      callee: ArrowFunctionExpression[174,260]
        body: BlockStatement[180,260]
          body[0]: VariableDeclaration[183,194] kind="let"
            declarations: VariableDeclarator[187,193]
              id: Identifier[187,193] name="record"
          body[1]: ExpressionStatement[196,215]
            expression: AssignmentExpression[196,214] operator="="
              left: Identifier[196,202] name="record"
              right: CallExpression[205,214]
                callee: Identifier[205,211] name="values"
                arguments: Literal[212,213] value=2 raw="2"
          body[2]: ForInStatement[217,258]
            left: VariableDeclaration[222,229] kind="var"
              declarations: VariableDeclarator[226,229]
                id: Identifier[226,229] name="key"
            right: Identifier[233,239] name="record"
            body: ExpressionStatement[241,258]
              expression: CallExpression[241,257]
                callee: MemberExpression[241,252]
                  object: Identifier[241,248] name="console"
                  property: Identifier[249,252] name="log"
                arguments: Identifier[253,256] name="key"
  body[3]: ExpressionStatement[265,371]
    expression: CallExpression[265,370]
      callee: ArrowFunctionExpression[266,367]
        body: BlockStatement[272,367]
          body[0]: VariableDeclaration[275,285] kind="let"
            declarations: VariableDeclarator[279,284]
              id: Identifier[279,284] name="twice"
          body[1]: ExpressionStatement[287,305]
            expression: AssignmentExpression[287,304] operator="="
              left: Identifier[287,292] name="twice"
              right: CallExpression[295,304]
                callee: Identifier[295,301] name="values"
                arguments: Literal[302,303] value=3 raw="3"
          body[2]: ForOfStatement[307,365]
            left: VariableDeclaration[312,322] kind="const"
              declarations: VariableDeclarator[318,322]
                id: Identifier[318,322] name="item"
            right: Identifier[326,331] name="twice"
            body: ExpressionStatement[333,365]
              expression: CallExpression[333,364]
                callee: MemberExpression[333,344]
                  object: Identifier[333,340] name="console"
                  property: Identifier[341,344] name="log"
                arguments[0]: Identifier[345,349] name="item"
                arguments[1]: MemberExpression[351,363]
                  object: Identifier[351,356] name="twice"
                  property: Identifier[357,363] name="length"
  body[4]: ExpressionStatement[447,464]
    expression: AssignmentExpression[447,463] operator="="
      left: MemberExpression[447,459]
        object: Identifier[447,457] name="globalThis"
        property: Identifier[458,459] name="b"
      right: Literal[462,463] value=4 raw="4"
  body[5]: VariableDeclaration[465,492] kind="const"
    declarations: VariableDeclarator[471,491]
      id: Identifier[471,479] name="shadowed"
      init: CallExpression[482,491]
        callee: Identifier[482,488] name="values"
        arguments: Identifier[489,490] name="b"
  body[6]: ForOfStatement[493,532]
    left: VariableDeclaration[498,503] kind="let"
      declarations: VariableDeclarator[502,503]
        id: Identifier[502,503] name="b"
    right: Identifier[507,515] name="shadowed"
    body: ExpressionStatement[517,532]
      expression: CallExpression[517,531]
        callee: MemberExpression[517,528]
          object: Identifier[517,524] name="console"
          property: Identifier[525,528] name="log"
        arguments: Identifier[529,530] name="b"
  body[7]: ExpressionStatement[533,673]
    expression: CallExpression[533,672]
      callee: ArrowFunctionExpression[534,669]
        body: BlockStatement[540,669]
          body[0]: VariableDeclaration[543,566] kind="var"
            declarations: VariableDeclarator[547,565]
              id: Identifier[547,553] name="hidden"
              init: CallExpression[556,565]
                callee: Identifier[556,562] name="values"
                arguments: Identifier[563,564] name="b"
          body[1]: ForOfStatement[568,605]
            left: VariableDeclaration[573,578] kind="let"
              declarations: VariableDeclarator[577,578]
                id: Identifier[577,578] name="b"
            right: Identifier[582,588] name="hidden"
            body: ExpressionStatement[590,605]
              expression: CallExpression[590,604]
                callee: MemberExpression[590,601]
                  object: Identifier[590,597] name="console"
                  property: Identifier[598,601] name="log"
                arguments: Identifier[602,603] name="b"
          body[2]: VariableDeclaration[607,628] kind="var"
            declarations: VariableDeclarator[611,627]
              id: Identifier[611,615] name="kept"
              init: CallExpression[618,627]
                callee: Identifier[618,624] name="values"
                arguments: Identifier[625,626] name="b"
          body[3]: ForInStatement[630,667]
            left: VariableDeclaration[635,642] kind="const"
              declarations: VariableDeclarator[641,642]
                id: Identifier[641,642] name="b"
            right: Identifier[646,650] name="kept"
            body: ExpressionStatement[652,667]
              expression: CallExpression[652,666]
                callee: MemberExpression[652,663]
                  object: Identifier[652,659] name="console"
                  property: Identifier[660,663] name="log"
                arguments: Identifier[664,665] name="b"
```

## prints {"mode":"beautify"}: code

```
const values = (seed) => {
  console.log("values", seed);
  return [seed, seed + 1];
};

(
  () => {
    let list;
    list = values(1);
    for (var item of list) console.log(item);
  }
)();
(
  () => {
    let record;
    record = values(2);
    for (var key in record) console.log(key);
  }
)();
(
  () => {
    let twice;
    twice = values(3);
    for (const item of twice) console.log(item, twice.length);
  }
)();
globalThis.b = 4;
const shadowed = values(b);
for (let b of shadowed) console.log(b);
(
  () => {
    var hidden = values(b);
    for (let b of hidden) console.log(b);
    var kept = values(b);
    for (const b in kept) console.log(b);
  }
)();
```

## prints {"mode":"minify"}: code

```
const values=seed=>{console.log("values",seed);return[seed,seed+1]};(()=>{let list;list=values(1);for(var item of list)console.log(item)})();(()=>{let record;record=values(2);for(var key in record)console.log(key)})();(()=>{let twice;twice=values(3);for(const item of twice)console.log(item,twice.length)})();globalThis.b=4;const shadowed=values(b);for(let b of shadowed)console.log(b);(()=>{var hidden=values(b);for(let b of hidden)console.log(b);var kept=values(b);for(const b in kept)console.log(b)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let values=seed=>(console.log("values",seed),[seed,seed+1]);for(var item of values(1))console.log(item);for(var key in values(2))console.log(key);{let twice=values(3);for(let item of twice)console.log(item,twice.length)}globalThis.b=4;let shadowed=values(b);for(let b of shadowed)console.log(b);var hidden=values(b);for(let b of hidden)console.log(b);var kept=values(b);for(let b in kept)console.log(b);
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
const values=o=>(console.log(`values`,o),[o,o+1]);(()=>{for(var o of values(1))console.log(o)})(),(()=>{for(var o in values(2))console.log(o)})();{let o=values(3);for(let l of o)console.log(l,o.length)}globalThis.b=4;const shadowed=values(b);for(let o of shadowed)console.log(o);(()=>{var o=values(b);for(let l of o)console.log(l);var l=values(b);for(let o in l)console.log(o)})();
```

## prints {"mode":"copy"}: code

```
const values = seed => {
	console.log("values", seed);
	return [seed, seed + 1];
};

(() => {
	let list;
	list = values(1);
	for (var item of list) console.log(item);
})();
(() => {
	let record;
	record = values(2);
	for (var key in record) console.log(key);
})();
(() => {
	let twice;
	twice = values(3);
	for (const item of twice) console.log(item, twice.length);
})();

// The head's own name is in its dead zone where the value would read it.
globalThis.b = 4;
const shadowed = values(b);
for (let b of shadowed) console.log(b);
(() => {
	var hidden = values(b);
	for (let b of hidden) console.log(b);
	var kept = values(b);
	for (const b in kept) console.log(b);
})();

```
