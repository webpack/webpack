## tokenizes: tokens

```
comment[0,70|2,70|0,2]// comment[71,122|73,122|71,73]// var[123,126] name[127,128] =[129,130] {[131,132] null[133,137] :[137,138] num[139,140] ,[140,141] true[142,146] :[146,147] num[148,149] ,[149,150] name[151,154] :[154,155] num[156,157] ,[157,158] num[159,160] :[160,161] num[162,163] }[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[179,180] [[180,181] null[181,185] ][185,186] ,[186,187] name[188,189] [[189,190] true[190,194] ][194,195] ,[195,196] name[197,198] [[198,199] name[199,202] ][202,203] ,[203,204] name[205,206] [[206,207] num[207,208] /[209,210] num[211,212] ][212,213] ,[213,214] name[215,216] [[216,217] num[217,218] ][218,219] )[219,220] ;[220,221] comment[222,301|224,301|222,224]// function[302,310] name[311,315] ([315,316] name[316,321] )[321,322] {[323,324] return[326,332] [[333,334] name[334,339] ==/!=/===/!==[340,343] name[344,349] ,[349,350] name[351,356] ==/!=/===/!==[357,360] name[361,366] ][366,367] ;[367,368] }[369,370] name[371,378] .[378,379] name[379,382] ([382,383] name[383,387] ([387,388] name[388,391] )[391,392] .[392,393] name[393,397] ([397,398] )[398,399] ,[399,400] name[401,405] ([405,406] string[406,409|407,408]="1" )[409,410] .[410,411] name[411,415] ([415,416] )[416,417] )[417,418] ;[418,419] comment[420,487|422,487|420,422]// var[488,491] name[492,498] =[499,500] num[501,502] ;[502,503] name[504,511] .[511,512] name[512,515] ([515,516] name[516,522] ==/!=/===/!==[523,526] name[527,533] )[533,534] ;[534,535] end=536
```

## parses: tree

```
Program[0,536] sourceType="module"
  body[0]: VariableDeclaration[123,166] kind="var"
    declarations: VariableDeclarator[127,165]
      id: Identifier[127,128] name="o"
      init: ObjectExpression[131,165]
        properties[0]: Property[133,140] kind="init"
          key: Identifier[133,137] name="null"
          value: Literal[139,140] value=1 raw="1"
        properties[1]: Property[142,149] kind="init"
          key: Identifier[142,146] name="true"
          value: Literal[148,149] value=2 raw="2"
        properties[2]: Property[151,157] kind="init"
          key: Identifier[151,154] name="NaN"
          value: Literal[156,157] value=3 raw="3"
        properties[3]: Property[159,163] kind="init"
          key: Literal[159,160] value=1 raw="1"
          value: Literal[162,163] value=4 raw="4"
  body[1]: ExpressionStatement[167,221]
    expression: CallExpression[167,220]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments[0]: MemberExpression[179,186] computed
        object: Identifier[179,180] name="o"
        property: Literal[181,185] raw="null"
      arguments[1]: MemberExpression[188,195] computed
        object: Identifier[188,189] name="o"
        property: Literal[190,194] value=true raw="true"
      arguments[2]: MemberExpression[197,203] computed
        object: Identifier[197,198] name="o"
        property: Identifier[199,202] name="NaN"
      arguments[3]: MemberExpression[205,213] computed
        object: Identifier[205,206] name="o"
        property: BinaryExpression[207,212] operator="/"
          left: Literal[207,208] value=0 raw="0"
          right: Literal[211,212] value=0 raw="0"
      arguments[4]: MemberExpression[215,219] computed
        object: Identifier[215,216] name="o"
        property: Literal[217,218] value=1 raw="1"
  body[2]: FunctionDeclaration[302,370]
    id: Identifier[311,315] name="self"
    params: Identifier[316,321] name="value"
    body: BlockStatement[323,370]
      body: ReturnStatement[326,368]
        argument: ArrayExpression[333,367]
          elements[0]: BinaryExpression[334,349] operator="==="
            left: Identifier[334,339] name="value"
            right: Identifier[344,349] name="value"
          elements[1]: BinaryExpression[351,366] operator="!=="
            left: Identifier[351,356] name="value"
            right: Identifier[361,366] name="value"
  body[3]: ExpressionStatement[371,419]
    expression: CallExpression[371,418]
      callee: MemberExpression[371,382]
        object: Identifier[371,378] name="console"
        property: Identifier[379,382] name="log"
      arguments[0]: CallExpression[383,399]
        callee: MemberExpression[383,397]
          object: CallExpression[383,392]
            callee: Identifier[383,387] name="self"
            arguments: Identifier[388,391] name="NaN"
          property: Identifier[393,397] name="join"
      arguments[1]: CallExpression[401,417]
        callee: MemberExpression[401,415]
          object: CallExpression[401,410]
            callee: Identifier[401,405] name="self"
            arguments: Literal[406,409] value="1" raw="\"1\""
          property: Identifier[411,415] name="join"
  body[4]: VariableDeclaration[488,503] kind="var"
    declarations: VariableDeclarator[492,502]
      id: Identifier[492,498] name="global"
      init: Literal[501,502] value=1 raw="1"
  body[5]: ExpressionStatement[504,535]
    expression: CallExpression[504,534]
      callee: MemberExpression[504,515]
        object: Identifier[504,511] name="console"
        property: Identifier[512,515] name="log"
      arguments: BinaryExpression[516,533] operator="==="
        left: Identifier[516,522] name="global"
        right: Identifier[527,533] name="global"
```

## prints {"mode":"beautify"}: code

```
var o = { null: 1, true: 2, NaN: 3, 1: 4 };
console.log(o[null], o[true], o[NaN], o[0 / 0], o[1]);
function self(value) {
  return [value === value, value !== value];
}
console.log(self(NaN).join(), self("1").join());
var global = 1;
console.log(global === global);
```

## prints {"mode":"minify"}: code

```
var o={null:1,true:2,NaN:3,1:4};console.log(o[null],o[true],o[NaN],o[0/0],o[1]);function self(value){return[value===value,value!==value]}console.log(self(NaN).join(),self("1").join());var global=1;console.log(global===global);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var l={null:1,true:2,NaN:3,1:4};console.log(1,2,3,l.NaN,4);function o(l){return[l==l,l!=l]}console.log(o(NaN).join(),o("1").join()),console.log(!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={null:1,true:2,NaN:3,1:4};console.log(o.null,o.true,o.NaN,o.NaN,o[1]);function self(value){return[value==value,value!=value]}console.log(self(NaN).join(),self("1").join());var global=1;console.log(global===global);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var o={null:1,true:2,NaN:3,1:4};console.log(1,2,3,o.NaN,4);function self(value){return[value==value,value!=value]}console.log(self(NaN).join(),self("1").join()),console.log(!0);
```

## prints {"mode":"copy"}: code

```
// A constant key spelling a name reads after a `.`: `null`, booleans,
// `NaN` and `Infinity` key the strings they spell.
var o = { null: 1, true: 2, NaN: 3, 1: 4 };
console.log(o[null], o[true], o[NaN], o[0 / 0], o[1]);
// One name compares with itself alike loosely: `NaN` is not itself either way.
function self(value) {
	return [value === value, value !== value];
}
console.log(self(NaN).join(), self("1").join());
// A script's global may be a getter, which answers anew each read.
var global = 1;
console.log(global === global);

```
