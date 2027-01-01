## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] if[23,25] ([26,27] !/~[27,28] name[28,33] .[33,34] name[34,40] )[40,41] return[42,48] name[49,58] ;[58,59] return[61,67] name[68,73] ;[73,74] }[75,76] function[77,85] name[86,92] ([92,93] name[93,98] )[98,99] {[100,101] if[103,105] ([106,107] name[107,112] ==/!=/===/!==[113,116] name[117,126] )[126,127] return[128,134] name[135,144] ;[144,145] if[147,149] ([150,151] name[151,156] )[156,157] return[158,164] name[165,170] ;[170,171] return[173,179] string[180,187|181,186]="empty" ;[187,188] }[189,190] function[191,199] name[200,206] ([206,207] name[207,216] )[216,217] {[218,219] if[221,223] ([224,225] name[225,234] )[234,235] return[236,242] name[243,252] ;[252,253] return[255,261] num[262,263] ;[263,264] }[265,266] name[267,274] .[274,275] name[275,278] ([278,279] name[279,282] ([282,283] {[283,284] name[285,288] name[289,295] ([295,296] )[296,297] {[298,299] name[300,307] .[307,308] name[308,311] ([311,312] string[312,317|313,316]="get" )[317,318] ;[318,319] return[320,326] false[327,332] ;[332,333] }[334,335] }[336,337] )[337,338] ,[338,339] name[340,343] ([343,344] {[344,345] name[346,352] :[352,353] true[354,358] }[359,360] )[360,361] )[361,362] ;[362,363] name[364,371] .[371,372] name[372,375] ([375,376] name[376,382] ([382,383] )[383,384] ,[384,385] name[386,392] ([392,393] num[393,394] )[394,395] ,[395,396] name[397,403] ([403,404] num[404,405] )[405,406] ,[406,407] [[408,409] num[409,410] ,[410,411] num[412,413] ][413,414] .[414,415] name[415,418] ([418,419] name[419,425] )[425,426] )[426,427] ;[427,428] end=429
```

## parses: tree

```
Program[0,429] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,12] name="get"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,76]
      body[0]: IfStatement[23,59]
        test: UnaryExpression[27,40] prefix operator="!"
          argument: MemberExpression[28,40]
            object: Identifier[28,33] name="value"
            property: Identifier[34,40] name="active"
        consequent: ReturnStatement[42,59]
          argument: Identifier[49,58] name="undefined"
      body[1]: ReturnStatement[61,74]
        argument: Identifier[68,73] name="value"
  body[1]: FunctionDeclaration[77,190]
    id: Identifier[86,92] name="select"
    params: Identifier[93,98] name="value"
    body: BlockStatement[100,190]
      body[0]: IfStatement[103,145]
        test: BinaryExpression[107,126] operator="==="
          left: Identifier[107,112] name="value"
          right: Identifier[117,126] name="undefined"
        consequent: ReturnStatement[128,145]
          argument: Identifier[135,144] name="undefined"
      body[1]: IfStatement[147,171]
        test: Identifier[151,156] name="value"
        consequent: ReturnStatement[158,171]
          argument: Identifier[165,170] name="value"
      body[2]: ReturnStatement[173,188]
        argument: Literal[180,187] value="empty" raw="\"empty\""
  body[2]: FunctionDeclaration[191,266]
    id: Identifier[200,206] name="shadow"
    params: Identifier[207,216] name="undefined"
    body: BlockStatement[218,266]
      body[0]: IfStatement[221,253]
        test: Identifier[225,234] name="undefined"
        consequent: ReturnStatement[236,253]
          argument: Identifier[243,252] name="undefined"
      body[1]: ReturnStatement[255,264]
        argument: Literal[262,263] value=2 raw="2"
  body[3]: ExpressionStatement[267,363]
    expression: CallExpression[267,362]
      callee: MemberExpression[267,278]
        object: Identifier[267,274] name="console"
        property: Identifier[275,278] name="log"
      arguments[0]: CallExpression[279,338]
        callee: Identifier[279,282] name="get"
        arguments: ObjectExpression[283,337]
          properties: Property[285,335] kind="get"
            key: Identifier[289,295] name="active"
            value: FunctionExpression[295,335]
              body: BlockStatement[298,335]
                body[0]: ExpressionStatement[300,319]
                  expression: CallExpression[300,318]
                    callee: MemberExpression[300,311]
                      object: Identifier[300,307] name="console"
                      property: Identifier[308,311] name="log"
                    arguments: Literal[312,317] value="get" raw="\"get\""
                body[1]: ReturnStatement[320,333]
                  argument: Literal[327,332] value=false raw="false"
      arguments[1]: CallExpression[340,361]
        callee: Identifier[340,343] name="get"
        arguments: ObjectExpression[344,360]
          properties: Property[346,358] kind="init"
            key: Identifier[346,352] name="active"
            value: Literal[354,358] value=true raw="true"
  body[4]: ExpressionStatement[364,428]
    expression: CallExpression[364,427]
      callee: MemberExpression[364,375]
        object: Identifier[364,371] name="console"
        property: Identifier[372,375] name="log"
      arguments[0]: CallExpression[376,384]
        callee: Identifier[376,382] name="select"
      arguments[1]: CallExpression[386,395]
        callee: Identifier[386,392] name="select"
        arguments: Literal[393,394] value=0 raw="0"
      arguments[2]: CallExpression[397,406]
        callee: Identifier[397,403] name="select"
        arguments: Literal[404,405] value=3 raw="3"
      arguments[3]: CallExpression[408,426]
        callee: MemberExpression[408,418]
          object: ArrayExpression[408,414]
            elements[0]: Literal[409,410] value=1 raw="1"
            elements[1]: Literal[412,413] value=0 raw="0"
          property: Identifier[415,418] name="map"
        arguments: Identifier[419,425] name="shadow"
```

## prints {"mode":"beautify"}: code

```
function get(value) {
  if (!value.active) return undefined;
  return value;
}
function select(value) {
  if (value === undefined) return undefined;
  if (value) return value;
  return "empty";
}
function shadow(undefined) {
  if (undefined) return undefined;
  return 2;
}
console.log(
  get({
    get active() {
      console.log("get");
      return false;
    },
  }),
  get({ active: true })
);
console.log(select(), select(0), select(3), [1, 0].map(shadow));
```

## prints {"mode":"minify"}: code

```
function get(value){if(!value.active)return undefined;return value}function select(value){if(value===undefined)return undefined;if(value)return value;return"empty"}function shadow(undefined){if(undefined)return undefined;return 2}console.log(get({get active(){console.log("get");return false}}),get({active:true}));console.log(select(),select(0),select(3),[1,0].map(shadow));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function get(value){if(value.active)return value}function select(value){if(void 0!==value)return value||"empty"}function shadow(undefined){return undefined||2}console.log(get({get active(){return console.log("get"),!1}}),get({active:!0})),console.log(select(),select(0),select(3),[1,0].map(shadow));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function get(value){if(value.active)return value}function select(value){if(void 0!==value)return value||"empty"}function shadow(undefined){return undefined||2}console.log(get({get active(){return console.log("get"),!1}}),get({active:!0})),console.log(select(),select(0),select(3),[1,0].map(shadow));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
function get(e){if(e.active)return e}function select(e){if(e!==void 0)return e||"empty"}function shadow(e){return e||2}console.log(get({get active(){return console.log("get"),!1}}),get({active:!0})),console.log(select(),select(0),select(3),[1,0].map(shadow));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
function get(value){if(value.active)return value}function select(value){if(value!==void 0)return value||"empty"}console.log(get({get active(){return console.log("get"),!1}}),get({active:!0}));console.log(select(),select(0),select(3),[1,0].map(function(undefined){return undefined||2}));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module"}: code

```
function e(e){if(e.active)return e}function t(e){if(e!==void 0)return e||"empty"}console.log(e({get active(){return console.log("get"),!1}}),e({active:!0})),console.log(t(),t(0),t(3),[1,0].map(function(e){return e||2}));
```

## prints {"mode":"copy"}: code

```
function get(value) {
	if (!value.active) return undefined;
	return value;
}
function select(value) {
	if (value === undefined) return undefined;
	if (value) return value;
	return "empty";
}
function shadow(undefined) {
	if (undefined) return undefined;
	return 2;
}
console.log(get({ get active() { console.log("get"); return false; } }), get({ active: true }));
console.log(select(), select(0), select(3), [1, 0].map(shadow));

```
