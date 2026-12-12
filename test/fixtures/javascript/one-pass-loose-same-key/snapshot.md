## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,17] :[17,18] num[19,20] ,[20,21] name[23,26] :[26,27] name[28,31] ,[31,32] name[34,35] :[35,36] function[37,45] ([46,47] name[47,52] )[52,53] {[54,55] return[58,64] name[65,70] *[71,72] num[73,75] ;[75,76] }[78,79] }[80,81] ;[81,82] name[83,90] .[90,91] name[91,94] ([94,95] name[95,101] .[101,102] name[102,103] ==/!=/===/!==[104,107] name[108,114] .[114,115] name[115,116] ,[116,117] name[118,124] .[124,125] name[125,128] ==/!=/===/!==[129,132] name[133,139] .[139,140] name[140,143] ,[143,144] name[145,151] .[151,152] name[152,153] ==/!=/===/!==[154,157] name[158,164] .[164,165] name[165,166] ,[166,167] name[168,174] .[174,175] name[175,176] ([176,177] num[177,178] )[178,179] )[179,180] ;[180,181] var[183,186] name[187,192] =[193,194] num[195,196] ;[196,197] var[198,201] name[202,208] =[209,210] {[211,212] name[214,217] name[218,219] ([219,220] )[220,221] {[222,223] return[226,232] name[233,238] ++/--[238,240] %[241,242] num[243,244] ?[245,246] num[247,248] :[249,250] string[251,254|252,253]="1" ;[254,255] }[257,258] }[259,260] ;[260,261] name[262,269] .[269,270] name[270,273] ([273,274] name[274,280] .[280,281] name[281,282] ==/!=/===/!==[283,286] name[287,293] .[293,294] name[294,295] ,[295,296] name[297,303] .[303,304] name[304,305] ==/!=/===/!==[306,309] name[310,316] .[316,317] name[317,318] )[318,319] ;[319,320] var[322,325] name[326,331] =[332,333] name[334,343] ;[343,344] try[345,348] {[349,350] name[352,359] .[359,360] name[360,363] ([363,364] name[364,369] .[369,370] name[370,371] ==/!=/===/!==[372,375] name[376,381] .[381,382] name[382,383] )[383,384] ;[384,385] }[386,387] catch[388,393] ([394,395] name[395,396] )[396,397] {[398,399] name[401,408] .[408,409] name[409,412] ([412,413] name[413,414] .[414,415] name[415,419] )[419,420] ;[420,421] }[422,423] var[424,427] name[428,433] =[434,435] {[436,437] name[438,439] :[439,440] num[441,442] }[443,444] ;[444,445] name[446,453] .[453,454] name[454,457] ([457,458] name[458,463] .[463,464] name[464,465] ==/!=/===/!==[466,469] name[470,475] .[475,476] name[476,477] ,[477,478] name[479,484] ==/!=/===/!==[485,488] name[489,494] )[494,495] ;[495,496] function[498,506] name[507,511] ([511,512] name[512,517] )[517,518] {[519,520] return[522,528] name[529,534] .[534,535] name[535,536] ==/!=/===/!==[537,540] name[541,546] .[546,547] name[547,548] ;[548,549] }[550,551] name[552,559] .[559,560] name[560,563] ([563,564] name[564,568] ([568,569] {[569,570] name[571,572] :[572,573] num[574,575] }[576,577] )[577,578] )[578,579] ;[579,580] end=581
```

## parses: tree

```
Program[0,581] sourceType="module"
  body[0]: VariableDeclaration[0,82] kind="var"
    declarations: VariableDeclarator[4,81]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,81]
        properties[0]: Property[16,20] kind="init"
          key: Identifier[16,17] name="p"
          value: Literal[19,20] value=1 raw="1"
        properties[1]: Property[23,31] kind="init"
          key: Identifier[23,26] name="nan"
          value: Identifier[28,31] name="NaN"
        properties[2]: Property[34,79] kind="init"
          key: Identifier[34,35] name="f"
          value: FunctionExpression[37,79]
            params: Identifier[47,52] name="value"
            body: BlockStatement[54,79]
              body: ReturnStatement[58,76]
                argument: BinaryExpression[65,75] operator="*"
                  left: Identifier[65,70] name="value"
                  right: Literal[73,75] value=10 raw="10"
  body[1]: ExpressionStatement[83,181]
    expression: CallExpression[83,180]
      callee: MemberExpression[83,94]
        object: Identifier[83,90] name="console"
        property: Identifier[91,94] name="log"
      arguments[0]: BinaryExpression[95,116] operator="==="
        left: MemberExpression[95,103]
          object: Identifier[95,101] name="object"
          property: Identifier[102,103] name="p"
        right: MemberExpression[108,116]
          object: Identifier[108,114] name="object"
          property: Identifier[115,116] name="p"
      arguments[1]: BinaryExpression[118,143] operator="!=="
        left: MemberExpression[118,128]
          object: Identifier[118,124] name="object"
          property: Identifier[125,128] name="nan"
        right: MemberExpression[133,143]
          object: Identifier[133,139] name="object"
          property: Identifier[140,143] name="nan"
      arguments[2]: BinaryExpression[145,166] operator="==="
        left: MemberExpression[145,153]
          object: Identifier[145,151] name="object"
          property: Identifier[152,153] name="f"
        right: MemberExpression[158,166]
          object: Identifier[158,164] name="object"
          property: Identifier[165,166] name="f"
      arguments[3]: CallExpression[168,179]
        callee: MemberExpression[168,176]
          object: Identifier[168,174] name="object"
          property: Identifier[175,176] name="f"
        arguments: Literal[177,178] value=2 raw="2"
  body[2]: VariableDeclaration[183,197] kind="var"
    declarations: VariableDeclarator[187,196]
      id: Identifier[187,192] name="calls"
      init: Literal[195,196] value=0 raw="0"
  body[3]: VariableDeclaration[198,261] kind="var"
    declarations: VariableDeclarator[202,260]
      id: Identifier[202,208] name="tricky"
      init: ObjectExpression[211,260]
        properties: Property[214,258] kind="get"
          key: Identifier[218,219] name="p"
          value: FunctionExpression[219,258]
            body: BlockStatement[222,258]
              body: ReturnStatement[226,255]
                argument: ConditionalExpression[233,254]
                  test: BinaryExpression[233,244] operator="%"
                    left: UpdateExpression[233,240] operator="++"
                      argument: Identifier[233,238] name="calls"
                    right: Literal[243,244] value=2 raw="2"
                  consequent: Literal[247,248] value=1 raw="1"
                  alternate: Literal[251,254] value="1" raw="\"1\""
  body[4]: ExpressionStatement[262,320]
    expression: CallExpression[262,319]
      callee: MemberExpression[262,273]
        object: Identifier[262,269] name="console"
        property: Identifier[270,273] name="log"
      arguments[0]: BinaryExpression[274,295] operator="==="
        left: MemberExpression[274,282]
          object: Identifier[274,280] name="tricky"
          property: Identifier[281,282] name="p"
        right: MemberExpression[287,295]
          object: Identifier[287,293] name="tricky"
          property: Identifier[294,295] name="p"
      arguments[1]: BinaryExpression[297,318] operator="!=="
        left: MemberExpression[297,305]
          object: Identifier[297,303] name="tricky"
          property: Identifier[304,305] name="p"
        right: MemberExpression[310,318]
          object: Identifier[310,316] name="tricky"
          property: Identifier[317,318] name="p"
  body[5]: VariableDeclaration[322,344] kind="var"
    declarations: VariableDeclarator[326,343]
      id: Identifier[326,331] name="unset"
      init: Identifier[334,343] name="undefined"
  body[6]: TryStatement[345,423]
    block: BlockStatement[349,387]
      body: ExpressionStatement[352,385]
        expression: CallExpression[352,384]
          callee: MemberExpression[352,363]
            object: Identifier[352,359] name="console"
            property: Identifier[360,363] name="log"
          arguments: BinaryExpression[364,383] operator="==="
            left: MemberExpression[364,371]
              object: Identifier[364,369] name="later"
              property: Identifier[370,371] name="p"
            right: MemberExpression[376,383]
              object: Identifier[376,381] name="later"
              property: Identifier[382,383] name="p"
    handler: CatchClause[388,423]
      param: Identifier[395,396] name="e"
      body: BlockStatement[398,423]
        body: ExpressionStatement[401,421]
          expression: CallExpression[401,420]
            callee: MemberExpression[401,412]
              object: Identifier[401,408] name="console"
              property: Identifier[409,412] name="log"
            arguments: MemberExpression[413,419]
              object: Identifier[413,414] name="e"
              property: Identifier[415,419] name="name"
  body[7]: VariableDeclaration[424,445] kind="var"
    declarations: VariableDeclarator[428,444]
      id: Identifier[428,433] name="later"
      init: ObjectExpression[436,444]
        properties: Property[438,442] kind="init"
          key: Identifier[438,439] name="p"
          value: Literal[441,442] value=2 raw="2"
  body[8]: ExpressionStatement[446,496]
    expression: CallExpression[446,495]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments[0]: BinaryExpression[458,477] operator="==="
        left: MemberExpression[458,465]
          object: Identifier[458,463] name="later"
          property: Identifier[464,465] name="p"
        right: MemberExpression[470,477]
          object: Identifier[470,475] name="later"
          property: Identifier[476,477] name="p"
      arguments[1]: BinaryExpression[479,494] operator="==="
        left: Identifier[479,484] name="unset"
        right: Identifier[489,494] name="unset"
  body[9]: FunctionDeclaration[498,551]
    id: Identifier[507,511] name="read"
    params: Identifier[512,517] name="value"
    body: BlockStatement[519,551]
      body: ReturnStatement[522,549]
        argument: BinaryExpression[529,548] operator="==="
          left: MemberExpression[529,536]
            object: Identifier[529,534] name="value"
            property: Identifier[535,536] name="p"
          right: MemberExpression[541,548]
            object: Identifier[541,546] name="value"
            property: Identifier[547,548] name="p"
  body[10]: ExpressionStatement[552,580]
    expression: CallExpression[552,579]
      callee: MemberExpression[552,563]
        object: Identifier[552,559] name="console"
        property: Identifier[560,563] name="log"
      arguments: CallExpression[564,578]
        callee: Identifier[564,568] name="read"
        arguments: ObjectExpression[569,577]
          properties: Property[571,575] kind="init"
            key: Identifier[571,572] name="p"
            value: Literal[574,575] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var object =
  {
    p: 1,
    nan: NaN,
    f: function(value) {
      return value * 10;
    }
  };
console.log(
  object.p === object.p,
  object.nan !== object.nan,
  object.f === object.f,
  object.f(2)
);
var calls = 0;
var tricky =
  {
    get p() {
      return calls++ % 2 ? 1 : "1";
    }
  };
console.log(tricky.p === tricky.p, tricky.p !== tricky.p);
var unset = undefined;
try {
  console.log(later.p === later.p);
} catch (e) {
  console.log(e.name);
}
var later = { p: 2 };
console.log(later.p === later.p, unset === unset);
function read(value) {
  return value.p === value.p;
}
console.log(read({ p: 3 }));
```

## prints {"mode":"minify"}: code

```
var object={p:1,nan:NaN,f:function(value){return value*10}};console.log(object.p===object.p,object.nan!==object.nan,object.f===object.f,object.f(2));var calls=0;var tricky={get p(){return calls++%2?1:"1"}};console.log(tricky.p===tricky.p,tricky.p!==tricky.p);var unset=undefined;try{console.log(later.p===later.p)}catch(e){console.log(e.name)}var later={p:2};console.log(later.p===later.p,unset===unset);function read(value){return value.p===value.p}console.log(read({p:3}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var object={p:1,nan:NaN,f:function(value){return value*10}};console.log(!0,!0,object.f===object.f,object.f(2));var calls=0,tricky={get p(){return calls++%2?1:"1"}};console.log(tricky.p===tricky.p,tricky.p!==tricky.p);var unset;try{console.log(later.p===later.p)}catch(e){console.log(e.name)}var later={p:2};console.log(later.p===later.p,unset===unset),console.log(function(value){return value.p===value.p}({p:3}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var object={p:1,nan:NaN,f:function(value){return value*10}};console.log(object.p===object.p,object.nan!==object.nan,object.f===object.f,object.f(2));var calls=0,tricky={get p(){return calls++%2?1:"1"}};console.log(tricky.p===tricky.p,tricky.p!==tricky.p);var unset;try{console.log(later.p===later.p)}catch(e){console.log(e.name)}var later={p:2};console.log(later.p===later.p,unset===unset);function read(value){return value.p===value.p}console.log(read({p:3}));
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
var e={p:1,nan:NaN,f:function(e){return e*10}};console.log(!0,!0,e.f===e.f,e.f(2));var t=0,o={get p(){return t++%2?1:"1"}};console.log(o.p===o.p,o.p!==o.p);var l;try{console.log(a.p===a.p)}catch(e){console.log(e.name)}var a={p:2};console.log(a.p===a.p,l===l),console.log(function(e){return e.p===e.p}({p:3}));
```

## prints {"mode":"copy"}: code

```
var object = {
	p: 1,
	nan: NaN,
	f: function (value) {
		return value * 10;
	}
};
console.log(object.p === object.p, object.nan !== object.nan, object.f === object.f, object.f(2));

var calls = 0;
var tricky = {
	get p() {
		return calls++ % 2 ? 1 : "1";
	}
};
console.log(tricky.p === tricky.p, tricky.p !== tricky.p);

var unset = undefined;
try {
	console.log(later.p === later.p);
} catch (e) {
	console.log(e.name);
}
var later = { p: 2 };
console.log(later.p === later.p, unset === unset);

function read(value) {
	return value.p === value.p;
}
console.log(read({ p: 3 }));

```
