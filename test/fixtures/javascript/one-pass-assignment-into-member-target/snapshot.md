## tokenizes: tokens

```
comment[0,77|2,77|0,2]// function[78,86] name[87,91] ([91,92] )[92,93] {[94,95] return[97,103] {[104,105] name[106,107] :[107,108] num[109,110] }[111,112] ;[112,113] }[114,115] function[116,124] name[125,128] ([128,129] name[129,130] ,[130,131] name[132,133] )[133,134] {[135,136] name[138,139] =[140,141] name[142,143] ;[143,144] name[146,147] .[147,148] name[148,149] =[150,151] num[152,153] ;[153,154] return[156,162] name[163,164] ;[164,165] }[166,167] function[168,176] name[177,181] ([181,182] name[182,183] ,[183,184] name[185,186] )[186,187] {[188,189] name[191,192] =[193,194] name[195,196] ;[196,197] name[199,200] .[200,201] name[201,202] =[203,204] num[205,206] ;[206,207] return[209,215] name[216,217] ;[217,218] }[219,220] function[221,229] name[230,235] ([235,236] name[236,237] ,[237,238] name[239,240] )[240,241] {[242,243] name[245,246] =[247,248] name[249,253] ([253,254] )[254,255] ;[255,256] name[258,259] [[259,260] name[260,261] ][261,262] _=[263,265] num[266,267] ;[267,268] return[270,276] name[277,278] ;[278,279] }[280,281] function[282,290] name[291,295] ([295,296] name[296,297] ,[297,298] name[299,300] )[300,301] {[302,303] ([305,306] name[306,307] =[308,309] name[310,311] )[311,312] ,[312,313] ([314,315] name[315,316] .[316,317] name[317,322] .[322,323] name[323,324] =[325,326] num[327,328] )[328,329] ;[329,330] return[332,338] name[339,340] ;[340,341] }[342,343] name[344,351] .[351,352] name[352,355] ([355,356] name[356,360] ([360,361] )[361,362] .[362,363] name[363,364] ,[364,365] name[366,369] ([369,370] num[370,371] ,[371,372] {[373,374] }[374,375] )[375,376] .[376,377] name[377,378] ,[378,379] name[380,384] ([384,385] num[385,386] ,[386,387] {[388,389] }[389,390] )[390,391] .[391,392] name[392,393] ,[393,394] name[395,400] ([400,401] null[401,405] ,[405,406] string[407,410|408,409]="n" )[410,411] ,[411,412] name[413,417] ([417,418] num[418,419] ,[419,420] {[421,422] name[423,428] :[428,429] {[430,431] }[431,432] }[433,434] )[434,435] .[435,436] name[436,441] .[441,442] name[442,443] )[443,444] ;[444,445] name[446,453] .[453,454] name[454,457] ([457,458] name[458,461] ([461,462] num[462,463] ,[463,464] {[465,466] }[466,467] )[467,468] .[468,469] name[469,470] ,[470,471] name[472,476] ([476,477] num[477,478] ,[478,479] {[480,481] }[481,482] )[482,483] .[483,484] name[484,485] ,[485,486] name[487,492] ([492,493] null[493,497] ,[497,498] string[499,502|500,501]="m" )[502,503] ,[503,504] name[505,509] ([509,510] num[510,511] ,[511,512] {[513,514] name[515,520] :[520,521] {[522,523] }[523,524] }[525,526] )[526,527] .[527,528] name[528,533] .[533,534] name[534,535] )[535,536] ;[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: FunctionDeclaration[78,115]
    id: Identifier[87,91] name="make"
    body: BlockStatement[94,115]
      body: ReturnStatement[97,113]
        argument: ObjectExpression[104,112]
          properties: Property[106,110] kind="init"
            key: Identifier[106,107] name="n"
            value: Literal[109,110] value=0 raw="0"
  body[1]: FunctionDeclaration[116,167]
    id: Identifier[125,128] name="set"
    params[0]: Identifier[129,130] name="o"
    params[1]: Identifier[132,133] name="b"
    body: BlockStatement[135,167]
      body[0]: ExpressionStatement[138,144]
        expression: AssignmentExpression[138,143] operator="="
          left: Identifier[138,139] name="o"
          right: Identifier[142,143] name="b"
      body[1]: ExpressionStatement[146,154]
        expression: AssignmentExpression[146,153] operator="="
          left: MemberExpression[146,149]
            object: Identifier[146,147] name="o"
            property: Identifier[148,149] name="x"
          right: Literal[152,153] value=1 raw="1"
      body[2]: ReturnStatement[156,165]
        argument: Identifier[163,164] name="b"
  body[2]: FunctionDeclaration[168,220]
    id: Identifier[177,181] name="kept"
    params[0]: Identifier[182,183] name="o"
    params[1]: Identifier[185,186] name="b"
    body: BlockStatement[188,220]
      body[0]: ExpressionStatement[191,197]
        expression: AssignmentExpression[191,196] operator="="
          left: Identifier[191,192] name="o"
          right: Identifier[195,196] name="b"
      body[1]: ExpressionStatement[199,207]
        expression: AssignmentExpression[199,206] operator="="
          left: MemberExpression[199,202]
            object: Identifier[199,200] name="o"
            property: Identifier[201,202] name="x"
          right: Literal[205,206] value=2 raw="2"
      body[2]: ReturnStatement[209,218]
        argument: Identifier[216,217] name="o"
  body[3]: FunctionDeclaration[221,281]
    id: Identifier[230,235] name="keyed"
    params[0]: Identifier[236,237] name="o"
    params[1]: Identifier[239,240] name="k"
    body: BlockStatement[242,281]
      body[0]: ExpressionStatement[245,256]
        expression: AssignmentExpression[245,255] operator="="
          left: Identifier[245,246] name="o"
          right: CallExpression[249,255]
            callee: Identifier[249,253] name="make"
      body[1]: ExpressionStatement[258,268]
        expression: AssignmentExpression[258,267] operator="+="
          left: MemberExpression[258,262] computed
            object: Identifier[258,259] name="o"
            property: Identifier[260,261] name="k"
          right: Literal[266,267] value=1 raw="1"
      body[2]: ReturnStatement[270,279]
        argument: Identifier[277,278] name="k"
  body[4]: FunctionDeclaration[282,343]
    id: Identifier[291,295] name="deep"
    params[0]: Identifier[296,297] name="o"
    params[1]: Identifier[299,300] name="b"
    body: BlockStatement[302,343]
      body[0]: ExpressionStatement[305,330]
        expression: SequenceExpression[305,329]
          expressions[0]: AssignmentExpression[306,311] operator="="
            left: Identifier[306,307] name="o"
            right: Identifier[310,311] name="b"
          expressions[1]: AssignmentExpression[315,328] operator="="
            left: MemberExpression[315,324]
              object: MemberExpression[315,322]
                object: Identifier[315,316] name="o"
                property: Identifier[317,322] name="inner"
              property: Identifier[323,324] name="y"
            right: Literal[327,328] value=3 raw="3"
      body[1]: ReturnStatement[332,341]
        argument: Identifier[339,340] name="b"
  body[5]: ExpressionStatement[344,445]
    expression: CallExpression[344,444]
      callee: MemberExpression[344,355]
        object: Identifier[344,351] name="console"
        property: Identifier[352,355] name="log"
      arguments[0]: MemberExpression[356,364]
        object: CallExpression[356,362]
          callee: Identifier[356,360] name="make"
        property: Identifier[363,364] name="n"
      arguments[1]: MemberExpression[366,378]
        object: CallExpression[366,376]
          callee: Identifier[366,369] name="set"
          arguments[0]: Literal[370,371] value=1 raw="1"
          arguments[1]: ObjectExpression[373,375]
        property: Identifier[377,378] name="x"
      arguments[2]: MemberExpression[380,393]
        object: CallExpression[380,391]
          callee: Identifier[380,384] name="kept"
          arguments[0]: Literal[385,386] value=0 raw="0"
          arguments[1]: ObjectExpression[388,390]
        property: Identifier[392,393] name="x"
      arguments[3]: CallExpression[395,411]
        callee: Identifier[395,400] name="keyed"
        arguments[0]: Literal[401,405] raw="null"
        arguments[1]: Literal[407,410] value="n" raw="\"n\""
      arguments[4]: MemberExpression[413,443]
        object: MemberExpression[413,441]
          object: CallExpression[413,435]
            callee: Identifier[413,417] name="deep"
            arguments[0]: Literal[418,419] value=0 raw="0"
            arguments[1]: ObjectExpression[421,434]
              properties: Property[423,432] kind="init"
                key: Identifier[423,428] name="inner"
                value: ObjectExpression[430,432]
          property: Identifier[436,441] name="inner"
        property: Identifier[442,443] name="y"
  body[6]: ExpressionStatement[446,537]
    expression: CallExpression[446,536]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments[0]: MemberExpression[458,470]
        object: CallExpression[458,468]
          callee: Identifier[458,461] name="set"
          arguments[0]: Literal[462,463] value=2 raw="2"
          arguments[1]: ObjectExpression[465,467]
        property: Identifier[469,470] name="x"
      arguments[1]: MemberExpression[472,485]
        object: CallExpression[472,483]
          callee: Identifier[472,476] name="kept"
          arguments[0]: Literal[477,478] value=1 raw="1"
          arguments[1]: ObjectExpression[480,482]
        property: Identifier[484,485] name="x"
      arguments[2]: CallExpression[487,503]
        callee: Identifier[487,492] name="keyed"
        arguments[0]: Literal[493,497] raw="null"
        arguments[1]: Literal[499,502] value="m" raw="\"m\""
      arguments[3]: MemberExpression[505,535]
        object: MemberExpression[505,533]
          object: CallExpression[505,527]
            callee: Identifier[505,509] name="deep"
            arguments[0]: Literal[510,511] value=1 raw="1"
            arguments[1]: ObjectExpression[513,526]
              properties: Property[515,524] kind="init"
                key: Identifier[515,520] name="inner"
                value: ObjectExpression[522,524]
          property: Identifier[528,533] name="inner"
        property: Identifier[534,535] name="y"
```

## prints {"mode":"beautify"}: code

```
function make() {
  return { n: 0 };
}
function set(o, b) {
  o = b;
  o.x = 1;
  return b;
}
function kept(o, b) {
  o = b;
  o.x = 2;
  return o;
}
function keyed(o, k) {
  o = make();
  o[k] += 1;
  return k;
}
function deep(o, b) {
  o = b, o.inner.y = 3;
  return b;
}
console.log(
  make().n,
  set(1, {}).x,
  kept(0, {}).x,
  keyed(null, "n"),
  deep(0, { inner: {} }).inner.y
);
console.log(
  set(2, {}).x,
  kept(1, {}).x,
  keyed(null, "m"),
  deep(1, { inner: {} }).inner.y
);
```

## prints {"mode":"minify"}: code

```
function make(){return{n:0}}function set(o,b){o=b;o.x=1;return b}function kept(o,b){o=b;o.x=2;return o}function keyed(o,k){o=make();o[k]+=1;return k}function deep(o,b){o=b,o.inner.y=3;return b}console.log(make().n,set(1,{}).x,kept(0,{}).x,keyed(null,"n"),deep(0,{inner:{}}).inner.y);console.log(set(2,{}).x,kept(1,{}).x,keyed(null,"m"),deep(1,{inner:{}}).inner.y);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function make(){return{n:0}}function set(o,b){return b.x=1,b}function kept(o,b){return(o=b).x=2,o}function keyed(o,k){return make()[k]+=1,k}function deep(o,b){return b.inner.y=3,b}console.log(make().n,set(1,{}).x,kept(0,{}).x,keyed(0,"n"),deep(0,{inner:{}}).inner.y);console.log(set(2,{}).x,kept(1,{}).x,keyed(0,"m"),deep(1,{inner:{}}).inner.y);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(){return{n:0}}function set(o,b){return b.x=1,b}function kept(o,b){return(o=b).x=2,o}function keyed(o,k){return make()[k]+=1,k}function deep(o,b){return b.inner.y=3,b}console.log(make().n,set(1,{}).x,kept(0,{}).x,keyed(null,"n"),deep(0,{inner:{}}).inner.y);console.log(set(2,{}).x,kept(1,{}).x,keyed(null,"m"),deep(1,{inner:{}}).inner.y);
```

## prints {"mode":"copy"}: code

```
// An assignment folds into the object of the member the next statement sets.
function make() {
	return { n: 0 };
}
function set(o, b) {
	o = b;
	o.x = 1;
	return b;
}
function kept(o, b) {
	o = b;
	o.x = 2;
	return o;
}
function keyed(o, k) {
	o = make();
	o[k] += 1;
	return k;
}
function deep(o, b) {
	(o = b), (o.inner.y = 3);
	return b;
}
console.log(make().n, set(1, {}).x, kept(0, {}).x, keyed(null, "n"), deep(0, { inner: {} }).inner.y);
console.log(set(2, {}).x, kept(1, {}).x, keyed(null, "m"), deep(1, { inner: {} }).inner.y);

```
