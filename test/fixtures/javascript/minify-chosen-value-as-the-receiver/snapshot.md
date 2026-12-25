## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] ,[19,20] name[21,24] )[24,25] {[26,27] var[29,32] name[33,40] ;[40,41] name[43,47] .[47,48] name[48,53] ++/--[53,55] ;[55,56] if[58,60] ([61,62] name[62,65] )[65,66] {[67,68] name[71,78] =[79,80] name[81,85] ;[85,86] }[88,89] else[90,94] {[95,96] name[99,106] =[107,108] name[109,113] .[113,114] name[114,121] =[122,123] {[124,125] }[125,126] ;[126,127] }[129,130] name[132,139] .[139,140] name[140,147] =[148,149] string[150,153|151,152]="1" ;[153,154] return[156,162] name[163,170] ;[170,171] }[172,173] const[174,179] name[180,185] =[186,187] {[188,189] name[190,195] :[195,196] num[197,198] }[199,200] ;[200,201] const[202,207] name[208,214] =[215,216] {[217,218] name[219,224] :[224,225] num[226,227] }[228,229] ;[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,248] ([248,249] name[249,254] ,[254,255] true[256,260] )[260,261] ==/!=/===/!==[262,265] name[266,271] ,[271,272] name[273,278] ([278,279] name[279,285] ,[285,286] false[287,292] )[292,293] ==/!=/===/!==[294,297] name[298,304] .[304,305] name[305,312] )[312,313] ;[313,314] name[315,322] .[322,323] name[323,326] ([326,327] name[327,331] .[331,332] name[332,341] ([341,342] [[342,343] name[343,348] ,[348,349] name[350,356] ][356,357] )[357,358] )[358,359] ;[359,360] function[361,369] name[370,376] ([376,377] name[377,381] ,[381,382] name[383,387] ,[387,388] name[389,394] ,[394,395] name[396,400] )[400,401] {[402,403] if[405,407] ([408,409] name[409,413] )[413,414] {[415,416] }[418,419] else[420,424] if[425,427] ([428,429] name[429,433] )[433,434] name[435,439] ([439,440] )[440,441] ;[441,442] else[444,448] {[449,450] if[453,455] ([456,457] name[457,462] )[462,463] name[464,469] =[470,471] name[472,476] ([476,477] )[477,478] ;[478,479] else[482,486] name[487,492] =[493,494] {[495,496] }[496,497] ;[497,498] name[501,506] .[506,507] name[507,511] =[512,513] num[514,515] ;[515,516] }[518,519] return[521,527] name[528,533] ;[533,534] }[535,536] function[537,545] name[546,552] ([552,553] name[553,557] ,[557,558] name[559,564] ,[564,565] name[566,570] )[570,571] {[572,573] if[575,577] ([578,579] name[579,583] )[583,584] name[585,589] ([589,590] )[590,591] ;[591,592] else[594,598] {[599,600] {[603,604] if[608,610] ([611,612] name[612,617] )[617,618] name[619,624] =[625,626] name[627,631] ([631,632] )[632,633] ;[633,634] else[638,642] name[643,648] =[649,650] {[651,652] }[652,653] ;[653,654] name[658,663] .[663,664] name[664,668] =[669,670] num[671,672] ;[672,673] }[676,677] }[679,680] return[682,688] name[689,694] ;[694,695] }[696,697] const[698,703] name[704,708] =[709,710] ([711,712] )[712,713] =>[714,716] ([717,718] {[718,719] name[720,724] :[724,725] num[726,727] }[728,729] )[729,730] ;[730,731] name[732,739] .[739,740] name[740,743] ([743,744] name[744,748] .[748,749] name[749,758] ([758,759] [[759,760] name[760,766] ([766,767] num[767,768] ,[768,769] num[770,771] ,[771,772] num[773,774] ,[774,775] name[776,780] )[780,781] ,[781,782] name[783,789] ([789,790] num[790,791] ,[791,792] num[793,794] ,[794,795] num[796,797] ,[797,798] name[799,803] )[803,804] ,[804,805] name[806,812] ([812,813] num[813,814] ,[814,815] num[816,817] ,[817,818] num[819,820] ,[820,821] name[822,826] )[826,827] ,[827,828] name[829,835] ([835,836] num[836,837] ,[837,838] name[839,843] ,[843,844] num[845,846] ,[846,847] name[848,852] )[852,853] ][853,854] )[854,855] )[855,856] ;[856,857] name[858,865] .[865,866] name[866,869] ([869,870] name[870,874] .[874,875] name[875,884] ([884,885] [[885,886] name[886,892] ([892,893] num[893,894] ,[894,895] num[896,897] ,[897,898] name[899,903] )[903,904] ,[904,905] name[906,912] ([912,913] num[913,914] ,[914,915] num[916,917] ,[917,918] name[919,923] )[923,924] ,[924,925] name[926,932] ([932,933] num[933,934] ,[934,935] num[936,937] ,[937,938] name[939,943] )[943,944] ][944,945] )[945,946] )[946,947] ;[947,948] end=949
```

## parses: tree

```
Program[0,949] sourceType="module"
  body[0]: FunctionDeclaration[0,173]
    id: Identifier[9,14] name="start"
    params[0]: Identifier[15,19] name="root"
    params[1]: Identifier[21,24] name="has"
    body: BlockStatement[26,173]
      body[0]: VariableDeclaration[29,41] kind="var"
        declarations: VariableDeclarator[33,40]
          id: Identifier[33,40] name="library"
      body[1]: ExpressionStatement[43,56]
        expression: UpdateExpression[43,55] operator="++"
          argument: MemberExpression[43,53]
            object: Identifier[43,47] name="root"
            property: Identifier[48,53] name="count"
      body[2]: IfStatement[58,130]
        test: Identifier[62,65] name="has"
        consequent: BlockStatement[67,89]
          body: ExpressionStatement[71,86]
            expression: AssignmentExpression[71,85] operator="="
              left: Identifier[71,78] name="library"
              right: Identifier[81,85] name="root"
        alternate: BlockStatement[95,130]
          body: ExpressionStatement[99,127]
            expression: AssignmentExpression[99,126] operator="="
              left: Identifier[99,106] name="library"
              right: AssignmentExpression[109,126] operator="="
                left: MemberExpression[109,121]
                  object: Identifier[109,113] name="root"
                  property: Identifier[114,121] name="library"
                right: ObjectExpression[124,126]
      body[3]: ExpressionStatement[132,154]
        expression: AssignmentExpression[132,153] operator="="
          left: MemberExpression[132,147]
            object: Identifier[132,139] name="library"
            property: Identifier[140,147] name="version"
          right: Literal[150,153] value="1" raw="\"1\""
      body[4]: ReturnStatement[156,171]
        argument: Identifier[163,170] name="library"
  body[1]: VariableDeclaration[174,201] kind="const"
    declarations: VariableDeclarator[180,200]
      id: Identifier[180,185] name="first"
      init: ObjectExpression[188,200]
        properties: Property[190,198] kind="init"
          key: Identifier[190,195] name="count"
          value: Literal[197,198] value=0 raw="0"
  body[2]: VariableDeclaration[202,230] kind="const"
    declarations: VariableDeclarator[208,229]
      id: Identifier[208,214] name="second"
      init: ObjectExpression[217,229]
        properties: Property[219,227] kind="init"
          key: Identifier[219,224] name="count"
          value: Literal[226,227] value=0 raw="0"
  body[3]: ExpressionStatement[231,314]
    expression: CallExpression[231,313]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments[0]: BinaryExpression[243,271] operator="==="
        left: CallExpression[243,261]
          callee: Identifier[243,248] name="start"
          arguments[0]: Identifier[249,254] name="first"
          arguments[1]: Literal[256,260] value=true raw="true"
        right: Identifier[266,271] name="first"
      arguments[1]: BinaryExpression[273,312] operator="==="
        left: CallExpression[273,293]
          callee: Identifier[273,278] name="start"
          arguments[0]: Identifier[279,285] name="second"
          arguments[1]: Literal[287,292] value=false raw="false"
        right: MemberExpression[298,312]
          object: Identifier[298,304] name="second"
          property: Identifier[305,312] name="library"
  body[4]: ExpressionStatement[315,360]
    expression: CallExpression[315,359]
      callee: MemberExpression[315,326]
        object: Identifier[315,322] name="console"
        property: Identifier[323,326] name="log"
      arguments: CallExpression[327,358]
        callee: MemberExpression[327,341]
          object: Identifier[327,331] name="JSON"
          property: Identifier[332,341] name="stringify"
        arguments: ArrayExpression[342,357]
          elements[0]: Identifier[343,348] name="first"
          elements[1]: Identifier[350,356] name="second"
  body[5]: FunctionDeclaration[361,536]
    id: Identifier[370,376] name="inside"
    params[0]: Identifier[377,381] name="skip"
    params[1]: Identifier[383,387] name="call"
    params[2]: Identifier[389,394] name="value"
    params[3]: Identifier[396,400] name="make"
    body: BlockStatement[402,536]
      body[0]: IfStatement[405,519]
        test: Identifier[409,413] name="skip"
        consequent: BlockStatement[415,419]
        alternate: IfStatement[425,519]
          test: Identifier[429,433] name="call"
          consequent: ExpressionStatement[435,442]
            expression: CallExpression[435,441]
              callee: Identifier[435,439] name="call"
          alternate: BlockStatement[449,519]
            body[0]: IfStatement[453,498]
              test: Identifier[457,462] name="value"
              consequent: ExpressionStatement[464,479]
                expression: AssignmentExpression[464,478] operator="="
                  left: Identifier[464,469] name="value"
                  right: CallExpression[472,478]
                    callee: Identifier[472,476] name="make"
              alternate: ExpressionStatement[487,498]
                expression: AssignmentExpression[487,497] operator="="
                  left: Identifier[487,492] name="value"
                  right: ObjectExpression[495,497]
            body[1]: ExpressionStatement[501,516]
              expression: AssignmentExpression[501,515] operator="="
                left: MemberExpression[501,511]
                  object: Identifier[501,506] name="value"
                  property: Identifier[507,511] name="last"
                right: Literal[514,515] value=1 raw="1"
      body[1]: ReturnStatement[521,534]
        argument: Identifier[528,533] name="value"
  body[6]: FunctionDeclaration[537,697]
    id: Identifier[546,552] name="nested"
    params[0]: Identifier[553,557] name="skip"
    params[1]: Identifier[559,564] name="value"
    params[2]: Identifier[566,570] name="make"
    body: BlockStatement[572,697]
      body[0]: IfStatement[575,680]
        test: Identifier[579,583] name="skip"
        consequent: ExpressionStatement[585,592]
          expression: CallExpression[585,591]
            callee: Identifier[585,589] name="make"
        alternate: BlockStatement[599,680]
          body: BlockStatement[603,677]
            body[0]: IfStatement[608,654]
              test: Identifier[612,617] name="value"
              consequent: ExpressionStatement[619,634]
                expression: AssignmentExpression[619,633] operator="="
                  left: Identifier[619,624] name="value"
                  right: CallExpression[627,633]
                    callee: Identifier[627,631] name="make"
              alternate: ExpressionStatement[643,654]
                expression: AssignmentExpression[643,653] operator="="
                  left: Identifier[643,648] name="value"
                  right: ObjectExpression[651,653]
            body[1]: ExpressionStatement[658,673]
              expression: AssignmentExpression[658,672] operator="="
                left: MemberExpression[658,668]
                  object: Identifier[658,663] name="value"
                  property: Identifier[664,668] name="last"
                right: Literal[671,672] value=1 raw="1"
      body[1]: ReturnStatement[682,695]
        argument: Identifier[689,694] name="value"
  body[7]: VariableDeclaration[698,731] kind="const"
    declarations: VariableDeclarator[704,730]
      id: Identifier[704,708] name="make"
      init: ArrowFunctionExpression[711,730] expression
        body: ObjectExpression[718,729]
          properties: Property[720,727] kind="init"
            key: Identifier[720,724] name="made"
            value: Literal[726,727] value=1 raw="1"
  body[8]: ExpressionStatement[732,857]
    expression: CallExpression[732,856]
      callee: MemberExpression[732,743]
        object: Identifier[732,739] name="console"
        property: Identifier[740,743] name="log"
      arguments: CallExpression[744,855]
        callee: MemberExpression[744,758]
          object: Identifier[744,748] name="JSON"
          property: Identifier[749,758] name="stringify"
        arguments: ArrayExpression[759,854]
          elements[0]: CallExpression[760,781]
            callee: Identifier[760,766] name="inside"
            arguments[0]: Literal[767,768] value=1 raw="1"
            arguments[1]: Literal[770,771] value=0 raw="0"
            arguments[2]: Literal[773,774] value=2 raw="2"
            arguments[3]: Identifier[776,780] name="make"
          elements[1]: CallExpression[783,804]
            callee: Identifier[783,789] name="inside"
            arguments[0]: Literal[790,791] value=0 raw="0"
            arguments[1]: Literal[793,794] value=0 raw="0"
            arguments[2]: Literal[796,797] value=1 raw="1"
            arguments[3]: Identifier[799,803] name="make"
          elements[2]: CallExpression[806,827]
            callee: Identifier[806,812] name="inside"
            arguments[0]: Literal[813,814] value=0 raw="0"
            arguments[1]: Literal[816,817] value=0 raw="0"
            arguments[2]: Literal[819,820] value=0 raw="0"
            arguments[3]: Identifier[822,826] name="make"
          elements[3]: CallExpression[829,853]
            callee: Identifier[829,835] name="inside"
            arguments[0]: Literal[836,837] value=0 raw="0"
            arguments[1]: Identifier[839,843] name="make"
            arguments[2]: Literal[845,846] value=3 raw="3"
            arguments[3]: Identifier[848,852] name="make"
  body[9]: ExpressionStatement[858,948]
    expression: CallExpression[858,947]
      callee: MemberExpression[858,869]
        object: Identifier[858,865] name="console"
        property: Identifier[866,869] name="log"
      arguments: CallExpression[870,946]
        callee: MemberExpression[870,884]
          object: Identifier[870,874] name="JSON"
          property: Identifier[875,884] name="stringify"
        arguments: ArrayExpression[885,945]
          elements[0]: CallExpression[886,904]
            callee: Identifier[886,892] name="nested"
            arguments[0]: Literal[893,894] value=1 raw="1"
            arguments[1]: Literal[896,897] value=0 raw="0"
            arguments[2]: Identifier[899,903] name="make"
          elements[1]: CallExpression[906,924]
            callee: Identifier[906,912] name="nested"
            arguments[0]: Literal[913,914] value=0 raw="0"
            arguments[1]: Literal[916,917] value=1 raw="1"
            arguments[2]: Identifier[919,923] name="make"
          elements[2]: CallExpression[926,944]
            callee: Identifier[926,932] name="nested"
            arguments[0]: Literal[933,934] value=0 raw="0"
            arguments[1]: Literal[936,937] value=0 raw="0"
            arguments[2]: Identifier[939,943] name="make"
```

## prints {"mode":"beautify"}: code

```
function start(root, has) {
  var library;
  root.count++;
  if (has) {
    library = root;
  } else {
    library = root.library = {};
  }
  library.version = "1";
  return library;
}
const first = { count: 0 };
const second = { count: 0 };
console.log(
  start(first, true) === first,
  start(second, false) === second.library
);
console.log(JSON.stringify([first, second]));
function inside(skip, call, value, make) {
  if (skip) {} else if (call) call(); else {
    if (value) value = make(); else value = {};
    value.last = 1;
  }
  return value;
}
function nested(skip, value, make) {
  if (skip) make(); else {
    {
      if (value) value = make(); else value = {};
      value.last = 1;
    }
  }
  return value;
}
const make = () => ({ made: 1 });
console.log(
  JSON.stringify(
    [
      inside(1, 0, 2, make),
      inside(0, 0, 1, make),
      inside(0, 0, 0, make),
      inside(0, make, 3, make)
    ]
  )
);
console.log(
  JSON.stringify([nested(1, 0, make), nested(0, 1, make), nested(0, 0, make)])
);
```

## prints {"mode":"minify"}: code

```
function start(root,has){var library;root.count++;if(has){library=root}else{library=root.library={}}library.version="1";return library}const first={count:0};const second={count:0};console.log(start(first,true)===first,start(second,false)===second.library);console.log(JSON.stringify([first,second]));function inside(skip,call,value,make){if(skip){}else if(call)call();else{if(value)value=make();else value={};value.last=1}return value}function nested(skip,value,make){if(skip)make();else{{if(value)value=make();else value={};value.last=1}}return value}const make=()=>({made:1});console.log(JSON.stringify([inside(1,0,2,make),inside(0,0,1,make),inside(0,0,0,make),inside(0,make,3,make)]));console.log(JSON.stringify([nested(1,0,make),nested(0,1,make),nested(0,0,make)]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function start(root,has){var library;return root.count++,(library=has?root:root.library={}).version="1",library}const first={count:0},second={count:0};console.log(start(first,!0)===first,start(second,!1)===second.library),console.log(JSON.stringify([first,second]));function inside(skip,call,value,make){return skip||(call?call():(value=value?make():{}).last=1),value}function nested(skip,value,make){return skip?make():(value=value?make():{}).last=1,value}const make=()=>({made:1});console.log(JSON.stringify([inside(1,0,2,make),inside(0,0,1,make),inside(0,0,0,make),inside(0,make,3,make)])),console.log(JSON.stringify([nested(1,0,make),nested(0,1,make),nested(0,0,make)]));
```

## prints {"mode":"copy"}: code

```
function start(root, has) {
	var library;
	root.count++;
	if (has) {
		library = root;
	} else {
		library = root.library = {};
	}
	library.version = "1";
	return library;
}
const first = { count: 0 };
const second = { count: 0 };
console.log(start(first, true) === first, start(second, false) === second.library);
console.log(JSON.stringify([first, second]));
function inside(skip, call, value, make) {
	if (skip) {
	} else if (call) call();
	else {
		if (value) value = make();
		else value = {};
		value.last = 1;
	}
	return value;
}
function nested(skip, value, make) {
	if (skip) make();
	else {
		{
			if (value) value = make();
			else value = {};
			value.last = 1;
		}
	}
	return value;
}
const make = () => ({ made: 1 });
console.log(JSON.stringify([inside(1, 0, 2, make), inside(0, 0, 1, make), inside(0, 0, 0, make), inside(0, make, 3, make)]));
console.log(JSON.stringify([nested(1, 0, make), nested(0, 1, make), nested(0, 0, make)]));

```
