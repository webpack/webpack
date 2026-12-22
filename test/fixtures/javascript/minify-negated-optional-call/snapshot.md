## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] var[20,23] name[24,25] ,[25,26] name[27,28] ;[28,29] return[31,37] !/~[38,39] ([39,40] ([40,41] name[41,42] =[43,44] ([45,46] name[46,47] =[48,49] name[50,51] .[51,52] name[52,53] )[53,54] .[54,55] name[55,56] )[56,57] ==/!=/===/!==[58,61] null[62,66] &&[67,69] name[70,71] ==/!=/===/!==[72,75] void[76,80] num[81,82] &&[83,85] name[86,87] .[87,88] name[88,92] ([92,93] name[93,94] )[94,95] )[95,96] ||[97,99] name[100,101] .[101,102] name[102,103] ;[103,104] }[105,106] function[108,116] name[117,121] ([121,122] name[122,127] )[127,128] {[129,130] var[132,135] name[136,140] ;[140,141] return[143,149] !/~[150,151] ([151,152] ([152,153] name[153,157] =[158,159] name[160,165] .[165,166] name[166,170] )[170,171] ==/!=/===/!==[172,175] null[176,180] &&[181,183] name[184,188] ==/!=/===/!==[189,192] void[193,197] num[198,199] &&[200,202] name[203,207] .[207,208] name[208,212] )[212,213] ;[213,214] }[215,216] function[218,226] name[227,235] ([235,236] name[236,241] )[241,242] {[243,244] var[246,249] name[250,254] ;[254,255] return[257,263] !/~[264,265] ([265,266] ([266,267] name[267,271] =[272,273] name[274,279] .[279,280] name[280,284] )[284,285] ==/!=/===/!==[286,289] void[290,294] num[295,296] &&[297,299] name[300,304] ==/!=/===/!==[305,308] null[309,313] &&[314,316] name[317,321] .[321,322] name[322,325] ([325,326] )[326,327] )[327,328] ;[328,329] }[330,331] name[333,340] .[340,341] name[341,344] ([344,345] name[347,351] ([351,352] {[352,353] name[354,355] :[355,356] {[357,358] }[358,359] ,[359,360] name[361,362] :[362,363] false[364,369] }[370,371] )[371,372] ,[372,373] name[375,379] ([379,380] {[380,381] name[382,383] :[383,384] {[385,386] name[387,388] :[388,389] function[390,398] ([399,400] )[400,401] {[402,403] return[404,410] true[411,415] ;[415,416] }[417,418] }[419,420] ,[420,421] name[422,423] :[423,424] false[425,430] }[431,432] )[432,433] ,[433,434] name[436,440] ([440,441] {[441,442] name[443,444] :[444,445] {[446,447] name[448,449] :[449,450] function[451,459] ([460,461] )[461,462] {[463,464] return[465,471] false[472,477] ;[477,478] }[479,480] }[481,482] ,[482,483] name[484,485] :[485,486] false[487,492] }[493,494] )[494,495] ,[495,496] name[498,502] ([502,503] {[503,504] name[505,509] :[509,510] {[511,512] }[512,513] }[514,515] )[515,516] ,[516,517] name[519,523] ([523,524] {[524,525] name[526,530] :[530,531] {[532,533] name[534,538] :[538,539] true[540,544] }[545,546] }[547,548] )[548,549] ,[549,550] name[552,556] ([556,557] {[557,558] name[559,563] :[563,564] {[565,566] name[567,571] :[571,572] false[573,578] }[579,580] }[581,582] )[582,583] ,[583,584] name[586,590] ([590,591] {[591,592] name[593,597] :[597,598] null[599,603] }[604,605] )[605,606] ,[606,607] name[609,613] ([613,614] {[614,615] }[615,616] )[616,617] ,[617,618] name[620,628] ([628,629] {[629,630] name[631,635] :[635,636] null[637,641] }[642,643] )[643,644] ,[644,645] name[647,655] ([655,656] {[656,657] name[658,662] :[662,663] {[664,665] name[666,669] :[669,670] function[671,679] ([680,681] )[681,682] {[683,684] return[685,691] false[692,697] ;[697,698] }[699,700] }[701,702] }[703,704] )[704,705] ,[705,706] name[708,716] ([716,717] {[717,718] }[718,719] )[719,720] )[721,722] ;[722,723] end=724
```

## parses: tree

```
Program[0,724] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,13] name="call"
    params: Identifier[14,15] name="r"
    body: BlockStatement[17,106]
      body[0]: VariableDeclaration[20,29] kind="var"
        declarations[0]: VariableDeclarator[24,25]
          id: Identifier[24,25] name="n"
        declarations[1]: VariableDeclarator[27,28]
          id: Identifier[27,28] name="o"
      body[1]: ReturnStatement[31,104]
        argument: LogicalExpression[38,103] operator="||"
          left: UnaryExpression[38,96] prefix operator="!"
            argument: LogicalExpression[40,95] operator="&&"
              left: LogicalExpression[40,82] operator="&&"
                left: BinaryExpression[40,66] operator="!=="
                  left: AssignmentExpression[41,56] operator="="
                    left: Identifier[41,42] name="n"
                    right: MemberExpression[45,56]
                      object: AssignmentExpression[46,53] operator="="
                        left: Identifier[46,47] name="o"
                        right: MemberExpression[50,53]
                          object: Identifier[50,51] name="r"
                          property: Identifier[52,53] name="t"
                      property: Identifier[55,56] name="h"
                  right: Literal[62,66] raw="null"
                right: BinaryExpression[70,82] operator="!=="
                  left: Identifier[70,71] name="n"
                  right: UnaryExpression[76,82] prefix operator="void"
                    argument: Literal[81,82] value=0 raw="0"
              right: CallExpression[86,95]
                callee: MemberExpression[86,92]
                  object: Identifier[86,87] name="n"
                  property: Identifier[88,92] name="call"
                arguments: Identifier[93,94] name="o"
          right: MemberExpression[100,103]
            object: Identifier[100,101] name="r"
            property: Identifier[102,103] name="x"
  body[1]: FunctionDeclaration[108,216]
    id: Identifier[117,121] name="read"
    params: Identifier[122,127] name="value"
    body: BlockStatement[129,216]
      body[0]: VariableDeclaration[132,141] kind="var"
        declarations: VariableDeclarator[136,140]
          id: Identifier[136,140] name="item"
      body[1]: ReturnStatement[143,214]
        argument: UnaryExpression[150,213] prefix operator="!"
          argument: LogicalExpression[152,212] operator="&&"
            left: LogicalExpression[152,199] operator="&&"
              left: BinaryExpression[152,180] operator="!=="
                left: AssignmentExpression[153,170] operator="="
                  left: Identifier[153,157] name="item"
                  right: MemberExpression[160,170]
                    object: Identifier[160,165] name="value"
                    property: Identifier[166,170] name="item"
                right: Literal[176,180] raw="null"
              right: BinaryExpression[184,199] operator="!=="
                left: Identifier[184,188] name="item"
                right: UnaryExpression[193,199] prefix operator="void"
                  argument: Literal[198,199] value=0 raw="0"
            right: MemberExpression[203,212]
              object: Identifier[203,207] name="item"
              property: Identifier[208,212] name="flag"
  body[2]: FunctionDeclaration[218,331]
    id: Identifier[227,235] name="reversed"
    params: Identifier[236,241] name="value"
    body: BlockStatement[243,331]
      body[0]: VariableDeclaration[246,255] kind="var"
        declarations: VariableDeclarator[250,254]
          id: Identifier[250,254] name="item"
      body[1]: ReturnStatement[257,329]
        argument: UnaryExpression[264,328] prefix operator="!"
          argument: LogicalExpression[266,327] operator="&&"
            left: LogicalExpression[266,313] operator="&&"
              left: BinaryExpression[266,296] operator="!=="
                left: AssignmentExpression[267,284] operator="="
                  left: Identifier[267,271] name="item"
                  right: MemberExpression[274,284]
                    object: Identifier[274,279] name="value"
                    property: Identifier[280,284] name="item"
                right: UnaryExpression[290,296] prefix operator="void"
                  argument: Literal[295,296] value=0 raw="0"
              right: BinaryExpression[300,313] operator="!=="
                left: Identifier[300,304] name="item"
                right: Literal[309,313] raw="null"
            right: CallExpression[317,327]
              callee: MemberExpression[317,325]
                object: Identifier[317,321] name="item"
                property: Identifier[322,325] name="run"
  body[3]: ExpressionStatement[333,723]
    expression: CallExpression[333,722]
      callee: MemberExpression[333,344]
        object: Identifier[333,340] name="console"
        property: Identifier[341,344] name="log"
      arguments[0]: CallExpression[347,372]
        callee: Identifier[347,351] name="call"
        arguments: ObjectExpression[352,371]
          properties[0]: Property[354,359] kind="init"
            key: Identifier[354,355] name="t"
            value: ObjectExpression[357,359]
          properties[1]: Property[361,369] kind="init"
            key: Identifier[361,362] name="x"
            value: Literal[364,369] value=false raw="false"
      arguments[1]: CallExpression[375,433]
        callee: Identifier[375,379] name="call"
        arguments: ObjectExpression[380,432]
          properties[0]: Property[382,420] kind="init"
            key: Identifier[382,383] name="t"
            value: ObjectExpression[385,420]
              properties: Property[387,418] kind="init"
                key: Identifier[387,388] name="h"
                value: FunctionExpression[390,418]
                  body: BlockStatement[402,418]
                    body: ReturnStatement[404,416]
                      argument: Literal[411,415] value=true raw="true"
          properties[1]: Property[422,430] kind="init"
            key: Identifier[422,423] name="x"
            value: Literal[425,430] value=false raw="false"
      arguments[2]: CallExpression[436,495]
        callee: Identifier[436,440] name="call"
        arguments: ObjectExpression[441,494]
          properties[0]: Property[443,482] kind="init"
            key: Identifier[443,444] name="t"
            value: ObjectExpression[446,482]
              properties: Property[448,480] kind="init"
                key: Identifier[448,449] name="h"
                value: FunctionExpression[451,480]
                  body: BlockStatement[463,480]
                    body: ReturnStatement[465,478]
                      argument: Literal[472,477] value=false raw="false"
          properties[1]: Property[484,492] kind="init"
            key: Identifier[484,485] name="x"
            value: Literal[487,492] value=false raw="false"
      arguments[3]: CallExpression[498,516]
        callee: Identifier[498,502] name="read"
        arguments: ObjectExpression[503,515]
          properties: Property[505,513] kind="init"
            key: Identifier[505,509] name="item"
            value: ObjectExpression[511,513]
      arguments[4]: CallExpression[519,549]
        callee: Identifier[519,523] name="read"
        arguments: ObjectExpression[524,548]
          properties: Property[526,546] kind="init"
            key: Identifier[526,530] name="item"
            value: ObjectExpression[532,546]
              properties: Property[534,544] kind="init"
                key: Identifier[534,538] name="flag"
                value: Literal[540,544] value=true raw="true"
      arguments[5]: CallExpression[552,583]
        callee: Identifier[552,556] name="read"
        arguments: ObjectExpression[557,582]
          properties: Property[559,580] kind="init"
            key: Identifier[559,563] name="item"
            value: ObjectExpression[565,580]
              properties: Property[567,578] kind="init"
                key: Identifier[567,571] name="flag"
                value: Literal[573,578] value=false raw="false"
      arguments[6]: CallExpression[586,606]
        callee: Identifier[586,590] name="read"
        arguments: ObjectExpression[591,605]
          properties: Property[593,603] kind="init"
            key: Identifier[593,597] name="item"
            value: Literal[599,603] raw="null"
      arguments[7]: CallExpression[609,617]
        callee: Identifier[609,613] name="read"
        arguments: ObjectExpression[614,616]
      arguments[8]: CallExpression[620,644]
        callee: Identifier[620,628] name="reversed"
        arguments: ObjectExpression[629,643]
          properties: Property[631,641] kind="init"
            key: Identifier[631,635] name="item"
            value: Literal[637,641] raw="null"
      arguments[9]: CallExpression[647,705]
        callee: Identifier[647,655] name="reversed"
        arguments: ObjectExpression[656,704]
          properties: Property[658,702] kind="init"
            key: Identifier[658,662] name="item"
            value: ObjectExpression[664,702]
              properties: Property[666,700] kind="init"
                key: Identifier[666,669] name="run"
                value: FunctionExpression[671,700]
                  body: BlockStatement[683,700]
                    body: ReturnStatement[685,698]
                      argument: Literal[692,697] value=false raw="false"
      arguments[10]: CallExpression[708,720]
        callee: Identifier[708,716] name="reversed"
        arguments: ObjectExpression[717,719]
```

## prints {"mode":"beautify"}: code

```
function call(r) {
  var n, o;
  return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function read(value) {
  var item;
  return !((item = value.item) !== null && item !== void 0 && item.flag);
}

function reversed(value) {
  var item;
  return !((item = value.item) !== void 0 && item !== null && item.run());
}

console.log(
  call({ t: {}, x: false }),
  call({
    t: {
      h: function () {
        return true;
      },
    },
    x: false,
  }),
  call({
    t: {
      h: function () {
        return false;
      },
    },
    x: false,
  }),
  read({ item: {} }),
  read({ item: { flag: true } }),
  read({ item: { flag: false } }),
  read({ item: null }),
  read({}),
  reversed({ item: null }),
  reversed({
    item: {
      run: function () {
        return false;
      },
    },
  }),
  reversed({})
);
```

## prints {"mode":"minify"}: code

```
function call(r){var n,o;return!((n=(o=r.t).h)!==null&&n!==void 0&&n.call(o))||r.x}function read(value){var item;return!((item=value.item)!==null&&item!==void 0&&item.flag)}function reversed(value){var item;return!((item=value.item)!==void 0&&item!==null&&item.run())}console.log(call({t:{},x:false}),call({t:{h:function(){return true}},x:false}),call({t:{h:function(){return false}},x:false}),read({item:{}}),read({item:{flag:true}}),read({item:{flag:false}}),read({item:null}),read({}),reversed({item:null}),reversed({item:{run:function(){return false}}}),reversed({}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function call(r){var n,o;return(n=(o=r.t).h)===null||n===void 0||!n.call(o)||r.x}function read(value){var item;return(item=value.item)===null||item===void 0||!item.flag}function reversed(value){var item;return(item=value.item)===void 0||item===null||!item.run()}console.log(call({t:{},x:!1}),call({t:{h:function(){return!0}},x:!1}),call({t:{h:function(){return!1}},x:!1}),read({item:{}}),read({item:{flag:!0}}),read({item:{flag:!1}}),read({item:null}),read({}),reversed({item:null}),reversed({item:{run:function(){return!1}}}),reversed({}));
```

## prints {"mode":"copy"}: code

```
function call(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function read(value) {
	var item;
	return !((item = value.item) !== null && item !== void 0 && item.flag);
}

function reversed(value) {
	var item;
	return !((item = value.item) !== void 0 && item !== null && item.run());
}

console.log(
	call({ t: {}, x: false }),
	call({ t: { h: function () { return true; } }, x: false }),
	call({ t: { h: function () { return false; } }, x: false }),
	read({ item: {} }),
	read({ item: { flag: true } }),
	read({ item: { flag: false } }),
	read({ item: null }),
	read({}),
	reversed({ item: null }),
	reversed({ item: { run: function () { return false; } } }),
	reversed({})
);

```
