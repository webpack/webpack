## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,35] )[35,36] {[37,38] return[40,46] function[47,55] ([56,57] )[57,58] {[59,60] var[63,66] name[67,71] =[72,73] ([74,75] name[75,78] .[78,79] name[79,83] ([83,84] string[84,90|85,89]="read" )[90,91] ,[91,92] name[93,98] .[98,99] name[99,105] )[105,106] ,[106,107] name[111,115] =[116,117] name[118,123] .[123,124] name[124,128] ;[128,129] name[132,135] .[135,136] name[136,140] ([140,141] name[141,145] )[145,146] ;[146,147] return[150,156] ([157,158] name[158,162] &&[163,165] name[166,170] ==/!=/===/!==[171,174] string[175,182|176,181]="_self" )[182,183] ||[184,186] name[187,191] ==/!=/===/!==[192,195] string[196,206|197,205]="modified" ;[206,207] }[209,210] ([210,211] )[211,212] ;[212,213] }[214,215] function[216,224] name[225,232] ([232,233] name[233,238] )[238,239] {[240,241] var[243,246] name[247,251] =[252,253] [[254,255] ][255,256] ;[256,257] for[259,262] ([263,264] var[264,267] name[268,269] =[270,271] num[272,273] ;[273,274] name[275,276] </>/<=/>=[277,278] name[279,284] .[284,285] name[285,291] ;[291,292] name[293,294] ++/--[294,296] )[296,297] {[298,299] name[302,306] .[306,307] name[307,311] ([311,312] function[316,324] ([325,326] )[326,327] {[328,329] var[334,337] name[338,342] =[343,344] name[345,350] [[350,351] name[351,352] ][352,353] ;[353,354] return[359,365] function[366,374] ([375,376] )[376,377] {[378,379] return[385,391] name[392,396] .[396,397] name[397,402] ;[402,403] }[408,409] ;[409,410] }[414,415] ([415,416] )[416,417] )[420,421] ;[421,422] }[424,425] return[427,433] name[434,438] .[438,439] name[439,442] ([442,443] function[443,451] ([452,453] name[453,457] )[457,458] {[459,460] return[463,469] name[470,474] ([474,475] )[475,476] ;[476,477] }[479,480] )[480,481] ;[481,482] }[483,484] name[485,492] .[492,493] name[493,496] ([496,497] name[499,505] ([505,506] {[506,507] name[508,514] :[514,515] string[516,524|517,523]="_blank" ,[524,525] name[526,530] :[530,531] string[532,539|533,538]="plain" }[540,541] )[541,542] ,[542,543] name[545,551] ([551,552] {[552,553] name[554,560] :[560,561] string[562,569|563,568]="_self" ,[569,570] name[571,575] :[575,576] string[577,587|578,586]="modified" }[588,589] )[589,590] ,[590,591] name[593,600] ([600,601] [[601,602] {[602,603] name[604,609] :[609,610] num[611,612] }[613,614] ,[614,615] {[616,617] name[618,623] :[623,624] num[625,626] }[627,628] ][628,629] )[629,630] .[630,631] name[631,635] ([635,636] )[636,637] ,[637,638] name[640,643] .[643,644] name[644,648] ([648,649] )[649,650] )[651,652] ;[652,653] end=654
```

## parses: tree

```
Program[0,654] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,215]
    id: Identifier[23,29] name="target"
    params: Identifier[30,35] name="event"
    body: BlockStatement[37,215]
      body: ReturnStatement[40,213]
        argument: CallExpression[47,212]
          callee: FunctionExpression[47,210]
            body: BlockStatement[59,210]
              body[0]: VariableDeclaration[63,129] kind="var"
                declarations[0]: VariableDeclarator[67,106]
                  id: Identifier[67,71] name="name"
                  init: SequenceExpression[75,105]
                    expressions[0]: CallExpression[75,91]
                      callee: MemberExpression[75,83]
                        object: Identifier[75,78] name="log"
                        property: Identifier[79,83] name="push"
                      arguments: Literal[84,90] value="read" raw="\"read\""
                    expressions[1]: MemberExpression[93,105]
                      object: Identifier[93,98] name="event"
                      property: Identifier[99,105] name="target"
                declarations[1]: VariableDeclarator[111,128]
                  id: Identifier[111,115] name="kind"
                  init: MemberExpression[118,128]
                    object: Identifier[118,123] name="event"
                    property: Identifier[124,128] name="kind"
              body[1]: ExpressionStatement[132,147]
                expression: CallExpression[132,146]
                  callee: MemberExpression[132,140]
                    object: Identifier[132,135] name="log"
                    property: Identifier[136,140] name="push"
                  arguments: Identifier[141,145] name="kind"
              body[2]: ReturnStatement[150,207]
                argument: LogicalExpression[157,206] operator="||"
                  left: LogicalExpression[158,182] operator="&&"
                    left: Identifier[158,162] name="name"
                    right: BinaryExpression[166,182] operator="!=="
                      left: Identifier[166,170] name="name"
                      right: Literal[175,182] value="_self" raw="\"_self\""
                  right: BinaryExpression[187,206] operator="==="
                    left: Identifier[187,191] name="kind"
                    right: Literal[196,206] value="modified" raw="\"modified\""
  body[2]: FunctionDeclaration[216,484]
    id: Identifier[225,232] name="readers"
    params: Identifier[233,238] name="items"
    body: BlockStatement[240,484]
      body[0]: VariableDeclaration[243,257] kind="var"
        declarations: VariableDeclarator[247,256]
          id: Identifier[247,251] name="made"
          init: ArrayExpression[254,256]
      body[1]: ForStatement[259,425]
        init: VariableDeclaration[264,273] kind="var"
          declarations: VariableDeclarator[268,273]
            id: Identifier[268,269] name="i"
            init: Literal[272,273] value=0 raw="0"
        test: BinaryExpression[275,291] operator="<"
          left: Identifier[275,276] name="i"
          right: MemberExpression[279,291]
            object: Identifier[279,284] name="items"
            property: Identifier[285,291] name="length"
        update: UpdateExpression[293,296] operator="++"
          argument: Identifier[293,294] name="i"
        body: BlockStatement[298,425]
          body: ExpressionStatement[302,422]
            expression: CallExpression[302,421]
              callee: MemberExpression[302,311]
                object: Identifier[302,306] name="made"
                property: Identifier[307,311] name="push"
              arguments: CallExpression[316,417]
                callee: FunctionExpression[316,415]
                  body: BlockStatement[328,415]
                    body[0]: VariableDeclaration[334,354] kind="var"
                      declarations: VariableDeclarator[338,353]
                        id: Identifier[338,342] name="item"
                        init: MemberExpression[345,353] computed
                          object: Identifier[345,350] name="items"
                          property: Identifier[351,352] name="i"
                    body[1]: ReturnStatement[359,410]
                      argument: FunctionExpression[366,409]
                        body: BlockStatement[378,409]
                          body: ReturnStatement[385,403]
                            argument: MemberExpression[392,402]
                              object: Identifier[392,396] name="item"
                              property: Identifier[397,402] name="value"
      body[2]: ReturnStatement[427,482]
        argument: CallExpression[434,481]
          callee: MemberExpression[434,442]
            object: Identifier[434,438] name="made"
            property: Identifier[439,442] name="map"
          arguments: FunctionExpression[443,480]
            params: Identifier[453,457] name="read"
            body: BlockStatement[459,480]
              body: ReturnStatement[463,477]
                argument: CallExpression[470,476]
                  callee: Identifier[470,474] name="read"
  body[3]: ExpressionStatement[485,653]
    expression: CallExpression[485,652]
      callee: MemberExpression[485,496]
        object: Identifier[485,492] name="console"
        property: Identifier[493,496] name="log"
      arguments[0]: CallExpression[499,542]
        callee: Identifier[499,505] name="target"
        arguments: ObjectExpression[506,541]
          properties[0]: Property[508,524] kind="init"
            key: Identifier[508,514] name="target"
            value: Literal[516,524] value="_blank" raw="\"_blank\""
          properties[1]: Property[526,539] kind="init"
            key: Identifier[526,530] name="kind"
            value: Literal[532,539] value="plain" raw="\"plain\""
      arguments[1]: CallExpression[545,590]
        callee: Identifier[545,551] name="target"
        arguments: ObjectExpression[552,589]
          properties[0]: Property[554,569] kind="init"
            key: Identifier[554,560] name="target"
            value: Literal[562,569] value="_self" raw="\"_self\""
          properties[1]: Property[571,587] kind="init"
            key: Identifier[571,575] name="kind"
            value: Literal[577,587] value="modified" raw="\"modified\""
      arguments[2]: CallExpression[593,637]
        callee: MemberExpression[593,635]
          object: CallExpression[593,630]
            callee: Identifier[593,600] name="readers"
            arguments: ArrayExpression[601,629]
              elements[0]: ObjectExpression[602,614]
                properties: Property[604,612] kind="init"
                  key: Identifier[604,609] name="value"
                  value: Literal[611,612] value=1 raw="1"
              elements[1]: ObjectExpression[616,628]
                properties: Property[618,626] kind="init"
                  key: Identifier[618,623] name="value"
                  value: Literal[625,626] value=2 raw="2"
          property: Identifier[631,635] name="join"
      arguments[3]: CallExpression[640,650]
        callee: MemberExpression[640,648]
          object: Identifier[640,643] name="log"
          property: Identifier[644,648] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function target(event) {
  return function () {
    var name = (log.push("read"), event.target), kind = event.kind;
    log.push(kind);
    return name && name !== "_self" || kind === "modified";
  }();
}
function readers(items) {
  var made = [];
  for (var i = 0; i < items.length; i++) {
    made.push(
      function () {
        var item = items[i];
        return function () {
          return item.value;
        };
      }()
    );
  }
  return made.map(function (read) {
    return read();
  });
}
console.log(
  target({ target: "_blank", kind: "plain" }),
  target({ target: "_self", kind: "modified" }),
  readers([{ value: 1 }, { value: 2 }]).join(),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function target(event){return function(){var name=(log.push("read"),event.target),kind=event.kind;log.push(kind);return name&&name!=="_self"||kind==="modified"}()}function readers(items){var made=[];for(var i=0;i<items.length;i++){made.push(function(){var item=items[i];return function(){return item.value}}())}return made.map(function(read){return read()})}console.log(target({target:"_blank",kind:"plain"}),target({target:"_self",kind:"modified"}),readers([{value:1},{value:2}]).join(),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function target(event){return name=(log.push(`read`),event.target),kind=event.kind,log.push(kind),name&&name!==`_self`||kind===`modified`;var name,kind}function readers(items){for(var made=[],i=0;i<items.length;i++)made.push(function(){var item=items[i];return function(){return item.value}}());return made.map(function(read){return read()})}console.log(target({target:`_blank`,kind:`plain`}),target({target:`_self`,kind:`modified`}),readers([{value:1},{value:2}]).join(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function target(event){return name=(log.push("read"),event.target),kind=event.kind,log.push(kind),name&&name!=="_self"||kind==="modified";var name,kind}function readers(items){for(var made=[],i=0;i<items.length;i++)made.push(function(){var item=items[i];return function(){return item.value}}());return made.map(function(read){return read()})}console.log(target({target:"_blank",kind:"plain"}),target({target:"_self",kind:"modified"}),readers([{value:1},{value:2}]).join(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function target(event) {
	return function () {
		var name = (log.push("read"), event.target),
			kind = event.kind;
		log.push(kind);
		return (name && name !== "_self") || kind === "modified";
	}();
}
function readers(items) {
	var made = [];
	for (var i = 0; i < items.length; i++) {
		made.push(
			function () {
				var item = items[i];
				return function () {
					return item.value;
				};
			}()
		);
	}
	return made.map(function (read) {
		return read();
	});
}
console.log(
	target({ target: "_blank", kind: "plain" }),
	target({ target: "_self", kind: "modified" }),
	readers([{ value: 1 }, { value: 2 }]).join(),
	log.join()
);

```
