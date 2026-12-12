## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,31] ([31,32] name[32,38] )[38,39] {[40,41] var[43,46] name[47,52] =[53,54] name[55,61] .[61,62] name[62,63] ;[63,64] return[66,72] name[73,78] ==/!=/===/!==[79,82] null[83,87] &&[88,90] name[91,96] ==/!=/===/!==[97,100] name[101,110] ;[110,111] }[112,113] function[114,122] name[123,129] ([129,130] name[130,136] )[136,137] {[138,139] var[141,144] name[145,150] =[151,152] name[153,159] .[159,160] name[160,161] ;[161,162] if[164,166] ([167,168] name[168,173] ==/!=/===/!==[174,177] null[178,182] &&[183,185] name[186,191] ==/!=/===/!==[192,195] name[196,205] )[205,206] name[207,210] .[210,211] name[211,215] ([215,216] string[216,221|217,220]="set" )[221,222] ;[222,223] }[224,225] function[226,234] name[235,242] ([242,243] name[243,249] )[249,250] {[251,252] var[254,257] name[258,263] =[264,265] name[266,272] .[272,273] name[273,277] ([277,278] )[278,279] ;[279,280] if[282,284] ([285,286] name[286,291] ==/!=/===/!==[292,295] null[296,300] ||[301,303] name[304,309] ==/!=/===/!==[310,313] void[314,318] num[319,320] )[320,321] return[322,328] ;[328,329] name[331,334] .[334,335] name[335,339] ([339,340] string[340,349|341,348]="guarded" )[349,350] ;[350,351] }[352,353] function[354,362] name[363,371] ([371,372] name[372,378] )[378,379] {[380,381] var[383,386] name[387,392] =[393,394] name[395,401] .[401,402] name[402,403] ,[403,404] name[407,412] =[413,414] name[415,420] ==/!=/===/!==[421,424] null[425,429] &&[430,432] typeof[433,439] name[440,445] ==/!=/===/!==[446,449] string[450,461|451,460]="undefined" ;[461,462] name[464,467] .[467,468] name[468,472] ([472,473] name[473,478] )[478,479] ;[479,480] }[481,482] var[483,486] name[487,494] =[495,496] [[497,498] {[500,501] name[502,503] :[503,504] num[505,506] ,[506,507] name[508,512] :[512,513] function[514,522] ([523,524] )[524,525] {[526,527] return[528,534] null[535,539] ;[539,540] }[541,542] }[543,544] ,[544,545] {[547,548] name[549,550] :[550,551] null[552,556] ,[556,557] name[558,562] :[562,563] function[564,572] ([573,574] )[574,575] {[576,577] return[578,584] num[585,586] ;[586,587] }[588,589] }[590,591] ,[591,592] {[594,595] name[596,600] :[600,601] function[602,610] ([611,612] )[612,613] {[614,615] }[615,616] }[617,618] ][619,620] ;[620,621] for[622,625] ([626,627] var[627,630] name[631,632] =[633,634] num[635,636] ;[636,637] name[638,639] </>/<=/>=[640,641] name[642,649] .[649,650] name[650,656] ;[656,657] name[658,659] ++/--[659,661] )[661,662] {[663,664] name[666,669] .[669,670] name[670,674] ([674,675] name[675,683] ([683,684] name[684,691] [[691,692] name[692,693] ][693,694] )[694,695] )[695,696] ;[696,697] name[699,705] ([705,706] name[706,713] [[713,714] name[714,715] ][715,716] )[716,717] ;[717,718] name[720,727] ([727,728] name[728,735] [[735,736] name[736,737] ][737,738] )[738,739] ;[739,740] name[742,750] ([750,751] name[751,758] [[758,759] name[759,760] ][760,761] )[761,762] ;[762,763] }[764,765] name[766,773] .[773,774] name[774,777] ([777,778] name[778,781] .[781,782] name[782,786] ([786,787] )[787,788] )[788,789] ;[789,790] end=791
```

## parses: tree

```
Program[0,791] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,113]
    id: Identifier[23,31] name="returned"
    params: Identifier[32,38] name="target"
    body: BlockStatement[40,113]
      body[0]: VariableDeclaration[43,64] kind="var"
        declarations: VariableDeclarator[47,63]
          id: Identifier[47,52] name="value"
          init: MemberExpression[55,63]
            object: Identifier[55,61] name="target"
            property: Identifier[62,63] name="x"
      body[1]: ReturnStatement[66,111]
        argument: LogicalExpression[73,110] operator="&&"
          left: BinaryExpression[73,87] operator="!=="
            left: Identifier[73,78] name="value"
            right: Literal[83,87] raw="null"
          right: BinaryExpression[91,110] operator="!=="
            left: Identifier[91,96] name="value"
            right: Identifier[101,110] name="undefined"
  body[2]: FunctionDeclaration[114,225]
    id: Identifier[123,129] name="tested"
    params: Identifier[130,136] name="target"
    body: BlockStatement[138,225]
      body[0]: VariableDeclaration[141,162] kind="var"
        declarations: VariableDeclarator[145,161]
          id: Identifier[145,150] name="value"
          init: MemberExpression[153,161]
            object: Identifier[153,159] name="target"
            property: Identifier[160,161] name="x"
      body[1]: IfStatement[164,223]
        test: LogicalExpression[168,205] operator="&&"
          left: BinaryExpression[168,182] operator="!=="
            left: Identifier[168,173] name="value"
            right: Literal[178,182] raw="null"
          right: BinaryExpression[186,205] operator="!=="
            left: Identifier[186,191] name="value"
            right: Identifier[196,205] name="undefined"
        consequent: ExpressionStatement[207,223]
          expression: CallExpression[207,222]
            callee: MemberExpression[207,215]
              object: Identifier[207,210] name="log"
              property: Identifier[211,215] name="push"
            arguments: Literal[216,221] value="set" raw="\"set\""
  body[3]: FunctionDeclaration[226,353]
    id: Identifier[235,242] name="guarded"
    params: Identifier[243,249] name="target"
    body: BlockStatement[251,353]
      body[0]: VariableDeclaration[254,280] kind="var"
        declarations: VariableDeclarator[258,279]
          id: Identifier[258,263] name="value"
          init: CallExpression[266,279]
            callee: MemberExpression[266,277]
              object: Identifier[266,272] name="target"
              property: Identifier[273,277] name="read"
      body[1]: IfStatement[282,329]
        test: LogicalExpression[286,320] operator="||"
          left: BinaryExpression[286,300] operator="==="
            left: Identifier[286,291] name="value"
            right: Literal[296,300] raw="null"
          right: BinaryExpression[304,320] operator="==="
            left: Identifier[304,309] name="value"
            right: UnaryExpression[314,320] prefix operator="void"
              argument: Literal[319,320] value=0 raw="0"
        consequent: ReturnStatement[322,329]
      body[2]: ExpressionStatement[331,351]
        expression: CallExpression[331,350]
          callee: MemberExpression[331,339]
            object: Identifier[331,334] name="log"
            property: Identifier[335,339] name="push"
          arguments: Literal[340,349] value="guarded" raw="\"guarded\""
  body[4]: FunctionDeclaration[354,482]
    id: Identifier[363,371] name="declared"
    params: Identifier[372,378] name="target"
    body: BlockStatement[380,482]
      body[0]: VariableDeclaration[383,462] kind="var"
        declarations[0]: VariableDeclarator[387,403]
          id: Identifier[387,392] name="value"
          init: MemberExpression[395,403]
            object: Identifier[395,401] name="target"
            property: Identifier[402,403] name="x"
        declarations[1]: VariableDeclarator[407,461]
          id: Identifier[407,412] name="known"
          init: LogicalExpression[415,461] operator="&&"
            left: BinaryExpression[415,429] operator="!=="
              left: Identifier[415,420] name="value"
              right: Literal[425,429] raw="null"
            right: BinaryExpression[433,461] operator="!=="
              left: UnaryExpression[433,445] prefix operator="typeof"
                argument: Identifier[440,445] name="value"
              right: Literal[450,461] value="undefined" raw="\"undefined\""
      body[1]: ExpressionStatement[464,480]
        expression: CallExpression[464,479]
          callee: MemberExpression[464,472]
            object: Identifier[464,467] name="log"
            property: Identifier[468,472] name="push"
          arguments: Identifier[473,478] name="known"
  body[5]: VariableDeclaration[483,621] kind="var"
    declarations: VariableDeclarator[487,620]
      id: Identifier[487,494] name="targets"
      init: ArrayExpression[497,620]
        elements[0]: ObjectExpression[500,544]
          properties[0]: Property[502,506] kind="init"
            key: Identifier[502,503] name="x"
            value: Literal[505,506] value=0 raw="0"
          properties[1]: Property[508,542] kind="init"
            key: Identifier[508,512] name="read"
            value: FunctionExpression[514,542]
              body: BlockStatement[526,542]
                body: ReturnStatement[528,540]
                  argument: Literal[535,539] raw="null"
        elements[1]: ObjectExpression[547,591]
          properties[0]: Property[549,556] kind="init"
            key: Identifier[549,550] name="x"
            value: Literal[552,556] raw="null"
          properties[1]: Property[558,589] kind="init"
            key: Identifier[558,562] name="read"
            value: FunctionExpression[564,589]
              body: BlockStatement[576,589]
                body: ReturnStatement[578,587]
                  argument: Literal[585,586] value=1 raw="1"
        elements[2]: ObjectExpression[594,618]
          properties: Property[596,616] kind="init"
            key: Identifier[596,600] name="read"
            value: FunctionExpression[602,616]
              body: BlockStatement[614,616]
  body[6]: ForStatement[622,765]
    init: VariableDeclaration[627,636] kind="var"
      declarations: VariableDeclarator[631,636]
        id: Identifier[631,632] name="i"
        init: Literal[635,636] value=0 raw="0"
    test: BinaryExpression[638,656] operator="<"
      left: Identifier[638,639] name="i"
      right: MemberExpression[642,656]
        object: Identifier[642,649] name="targets"
        property: Identifier[650,656] name="length"
    update: UpdateExpression[658,661] operator="++"
      argument: Identifier[658,659] name="i"
    body: BlockStatement[663,765]
      body[0]: ExpressionStatement[666,697]
        expression: CallExpression[666,696]
          callee: MemberExpression[666,674]
            object: Identifier[666,669] name="log"
            property: Identifier[670,674] name="push"
          arguments: CallExpression[675,695]
            callee: Identifier[675,683] name="returned"
            arguments: MemberExpression[684,694] computed
              object: Identifier[684,691] name="targets"
              property: Identifier[692,693] name="i"
      body[1]: ExpressionStatement[699,718]
        expression: CallExpression[699,717]
          callee: Identifier[699,705] name="tested"
          arguments: MemberExpression[706,716] computed
            object: Identifier[706,713] name="targets"
            property: Identifier[714,715] name="i"
      body[2]: ExpressionStatement[720,740]
        expression: CallExpression[720,739]
          callee: Identifier[720,727] name="guarded"
          arguments: MemberExpression[728,738] computed
            object: Identifier[728,735] name="targets"
            property: Identifier[736,737] name="i"
      body[3]: ExpressionStatement[742,763]
        expression: CallExpression[742,762]
          callee: Identifier[742,750] name="declared"
          arguments: MemberExpression[751,761] computed
            object: Identifier[751,758] name="targets"
            property: Identifier[759,760] name="i"
  body[7]: ExpressionStatement[766,790]
    expression: CallExpression[766,789]
      callee: MemberExpression[766,777]
        object: Identifier[766,773] name="console"
        property: Identifier[774,777] name="log"
      arguments: CallExpression[778,788]
        callee: MemberExpression[778,786]
          object: Identifier[778,781] name="log"
          property: Identifier[782,786] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function returned(target) {
  var value = target.x;
  return value !== null && value !== undefined;
}
function tested(target) {
  var value = target.x;
  if (value !== null && value !== undefined) log.push("set");
}
function guarded(target) {
  var value = target.read();
  if (value === null || value === void 0) return;
  log.push("guarded");
}
function declared(target) {
  var value = target.x, known = value !== null && typeof value !== "undefined";
  log.push(known);
}
var targets =
  [
    {
      x: 0,
      read: function() {
        return null;
      }
    },
    {
      x: null,
      read: function() {
        return 1;
      }
    },
    { read: function() {} }
  ];
for (var i = 0; i < targets.length; i++) {
  log.push(returned(targets[i]));
  tested(targets[i]);
  guarded(targets[i]);
  declared(targets[i]);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function returned(target){var value=target.x;return value!==null&&value!==undefined}function tested(target){var value=target.x;if(value!==null&&value!==undefined)log.push("set")}function guarded(target){var value=target.read();if(value===null||value===void 0)return;log.push("guarded")}function declared(target){var value=target.x,known=value!==null&&typeof value!=="undefined";log.push(known)}var targets=[{x:0,read:function(){return null}},{x:null,read:function(){return 1}},{read:function(){}}];for(var i=0;i<targets.length;i++){log.push(returned(targets[i]));tested(targets[i]);guarded(targets[i]);declared(targets[i])}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function returned(target){return target.x!=null}function tested(target){target.x!=null&&log.push("set")}function guarded(target){target.read()==null||log.push("guarded")}function declared(target){var known=target.x!=null;log.push(known)}for(var targets=[{x:0,read:function(){return null}},{x:null,read:function(){return 1}},{read:function(){}}],i=0;i<targets.length;i++)log.push(returned(targets[i])),tested(targets[i]),guarded(targets[i]),declared(targets[i]);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function returned(target) {
	var value = target.x;
	return value !== null && value !== undefined;
}
function tested(target) {
	var value = target.x;
	if (value !== null && value !== undefined) log.push("set");
}
function guarded(target) {
	var value = target.read();
	if (value === null || value === void 0) return;
	log.push("guarded");
}
function declared(target) {
	var value = target.x,
		known = value !== null && typeof value !== "undefined";
	log.push(known);
}
var targets = [
	{ x: 0, read: function () { return null; } },
	{ x: null, read: function () { return 1; } },
	{ read: function () {} }
];
for (var i = 0; i < targets.length; i++) {
	log.push(returned(targets[i]));
	tested(targets[i]);
	guarded(targets[i]);
	declared(targets[i]);
}
console.log(log.join());

```
