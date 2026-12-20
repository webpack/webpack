## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,24] ,[24,25] name[26,32] ,[32,33] name[34,37] )[37,38] {[39,40] var[42,45] name[46,52] ;[52,53] if[55,57] ([58,59] !/~[59,60] name[60,65] [[65,66] name[66,69] ][69,70] )[70,71] {[72,73] name[76,82] =[83,84] {[85,86] }[86,87] ;[87,88] if[91,93] ([94,95] name[95,101] .[101,102] name[102,106] )[106,107] name[108,114] .[114,115] name[115,119] =[120,121] name[122,128] .[128,129] name[129,133] ;[133,134] if[137,139] ([140,141] name[141,147] .[147,148] name[148,153] )[153,154] name[155,161] .[161,162] name[162,167] =[168,169] name[170,176] .[176,177] name[177,182] ;[182,183] name[186,191] [[191,192] name[192,195] ][195,196] =[197,198] name[199,205] ;[205,206] if[209,211] ([212,213] name[213,216] )[216,217] {[218,219] name[223,230] .[230,231] name[231,234] ([234,235] string[235,242|236,241]="added" )[242,243] ;[243,244] name[248,255] .[255,256] name[256,259] ([259,260] name[260,266] .[266,267] name[267,271] )[271,272] ;[272,273] }[276,277] }[279,280] return[282,288] name[289,294] [[294,295] name[295,298] ][298,299] ;[299,300] }[301,302] const[303,308] name[309,314] =[315,316] {[317,318] }[318,319] ;[319,320] for[321,324] ([325,326] const[326,331] name[332,335] name[336,338] [[339,340] string[340,343|341,342]="a" ,[343,344] string[345,348|346,347]="a" ,[348,349] string[350,353|351,352]="b" ][353,354] )[354,355] {[356,357] name[359,366] .[366,367] name[367,370] ([370,371] name[371,375] ([375,376] name[376,381] ,[381,382] name[383,386] ,[386,387] {[388,389] name[392,395] name[396,400] ([400,401] )[401,402] {[403,404] name[408,415] .[415,416] name[416,419] ([419,420] string[420,426|421,425]="read" )[426,427] ;[427,428] return[432,438] name[439,442] ;[442,443] }[446,447] ,[447,448] name[451,456] :[456,457] name[458,461] ==/!=/===/!==[462,465] string[466,469|467,468]="a" }[471,472] ,[472,473] name[474,477] ==/!=/===/!==[478,481] string[482,485|483,484]="a" )[485,486] )[486,487] ;[487,488] }[489,490] end=491
```

## parses: tree

```
Program[0,491] sourceType="module"
  body[0]: FunctionDeclaration[0,302]
    id: Identifier[9,13] name="fill"
    params[0]: Identifier[14,19] name="cache"
    params[1]: Identifier[21,24] name="key"
    params[2]: Identifier[26,32] name="source"
    params[3]: Identifier[34,37] name="log"
    body: BlockStatement[39,302]
      body[0]: VariableDeclaration[42,53] kind="var"
        declarations: VariableDeclarator[46,52]
          id: Identifier[46,52] name="record"
      body[1]: IfStatement[55,280]
        test: UnaryExpression[59,70] prefix operator="!"
          argument: MemberExpression[60,70] computed
            object: Identifier[60,65] name="cache"
            property: Identifier[66,69] name="key"
        consequent: BlockStatement[72,280]
          body[0]: ExpressionStatement[76,88]
            expression: AssignmentExpression[76,87] operator="="
              left: Identifier[76,82] name="record"
              right: ObjectExpression[85,87]
          body[1]: IfStatement[91,134]
            test: MemberExpression[95,106]
              object: Identifier[95,101] name="source"
              property: Identifier[102,106] name="name"
            consequent: ExpressionStatement[108,134]
              expression: AssignmentExpression[108,133] operator="="
                left: MemberExpression[108,119]
                  object: Identifier[108,114] name="record"
                  property: Identifier[115,119] name="name"
                right: MemberExpression[122,133]
                  object: Identifier[122,128] name="source"
                  property: Identifier[129,133] name="name"
          body[2]: IfStatement[137,183]
            test: MemberExpression[141,153]
              object: Identifier[141,147] name="source"
              property: Identifier[148,153] name="label"
            consequent: ExpressionStatement[155,183]
              expression: AssignmentExpression[155,182] operator="="
                left: MemberExpression[155,167]
                  object: Identifier[155,161] name="record"
                  property: Identifier[162,167] name="label"
                right: MemberExpression[170,182]
                  object: Identifier[170,176] name="source"
                  property: Identifier[177,182] name="label"
          body[3]: ExpressionStatement[186,206]
            expression: AssignmentExpression[186,205] operator="="
              left: MemberExpression[186,196] computed
                object: Identifier[186,191] name="cache"
                property: Identifier[192,195] name="key"
              right: Identifier[199,205] name="record"
          body[4]: IfStatement[209,277]
            test: Identifier[213,216] name="log"
            consequent: BlockStatement[218,277]
              body[0]: ExpressionStatement[223,244]
                expression: CallExpression[223,243]
                  callee: MemberExpression[223,234]
                    object: Identifier[223,230] name="console"
                    property: Identifier[231,234] name="log"
                  arguments: Literal[235,242] value="added" raw="\"added\""
              body[1]: ExpressionStatement[248,273]
                expression: CallExpression[248,272]
                  callee: MemberExpression[248,259]
                    object: Identifier[248,255] name="console"
                    property: Identifier[256,259] name="log"
                  arguments: MemberExpression[260,271]
                    object: Identifier[260,266] name="record"
                    property: Identifier[267,271] name="name"
      body[2]: ReturnStatement[282,300]
        argument: MemberExpression[289,299] computed
          object: Identifier[289,294] name="cache"
          property: Identifier[295,298] name="key"
  body[1]: VariableDeclaration[303,320] kind="const"
    declarations: VariableDeclarator[309,319]
      id: Identifier[309,314] name="cache"
      init: ObjectExpression[317,319]
  body[2]: ForOfStatement[321,490]
    left: VariableDeclaration[326,335] kind="const"
      declarations: VariableDeclarator[332,335]
        id: Identifier[332,335] name="key"
    right: ArrayExpression[339,354]
      elements[0]: Literal[340,343] value="a" raw="\"a\""
      elements[1]: Literal[345,348] value="a" raw="\"a\""
      elements[2]: Literal[350,353] value="b" raw="\"b\""
    body: BlockStatement[356,490]
      body: ExpressionStatement[359,488]
        expression: CallExpression[359,487]
          callee: MemberExpression[359,370]
            object: Identifier[359,366] name="console"
            property: Identifier[367,370] name="log"
          arguments: CallExpression[371,486]
            callee: Identifier[371,375] name="fill"
            arguments[0]: Identifier[376,381] name="cache"
            arguments[1]: Identifier[383,386] name="key"
            arguments[2]: ObjectExpression[388,472]
              properties[0]: Property[392,447] kind="get"
                key: Identifier[396,400] name="name"
                value: FunctionExpression[400,447]
                  body: BlockStatement[403,447]
                    body[0]: ExpressionStatement[408,428]
                      expression: CallExpression[408,427]
                        callee: MemberExpression[408,419]
                          object: Identifier[408,415] name="console"
                          property: Identifier[416,419] name="log"
                        arguments: Literal[420,426] value="read" raw="\"read\""
                    body[1]: ReturnStatement[432,443]
                      argument: Identifier[439,442] name="key"
              properties[1]: Property[451,469] kind="init"
                key: Identifier[451,456] name="label"
                value: BinaryExpression[458,469] operator="==="
                  left: Identifier[458,461] name="key"
                  right: Literal[466,469] value="a" raw="\"a\""
            arguments[3]: BinaryExpression[474,485] operator="==="
              left: Identifier[474,477] name="key"
              right: Literal[482,485] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
function fill(cache, key, source, log) {
  var record;
  if (!cache[key]) {
    record = {};
    if (source.name) record.name = source.name;
    if (source.label) record.label = source.label;
    cache[key] = record;
    if (log) {
      console.log("added");
      console.log(record.name);
    }
  }
  return cache[key];
}
const cache = {};
for (const key of ["a", "a", "b"]) {
  console.log(
    fill(
      cache,
      key,
      {
        get name() {
          console.log("read");
          return key;
        },
        label: key === "a",
      },
      key === "a"
    )
  );
}
```

## prints {"mode":"minify"}: code

```
function fill(cache,key,source,log){var record;if(!cache[key]){record={};if(source.name)record.name=source.name;if(source.label)record.label=source.label;cache[key]=record;if(log){console.log("added");console.log(record.name)}}return cache[key]}const cache={};for(const key of["a","a","b"]){console.log(fill(cache,key,{get name(){console.log("read");return key},label:key==="a"},key==="a"))}
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function fill(cache,key,source,log){var record;if(!cache[key]){record={};if(source.name)record.name=source.name;if(source.label)record.label=source.label;cache[key]=record;if(log)console.log("added"),console.log(record.name)}return cache[key]}let cache={};for(let key of["a","a","b"])console.log(fill(cache,key,{get name(){return console.log("read"),key},label:key==="a"},key==="a"));
```

## prints {"mode":"copy"}: code

```
function fill(cache, key, source, log) {
	var record;
	if (!cache[key]) {
		record = {};
		if (source.name) record.name = source.name;
		if (source.label) record.label = source.label;
		cache[key] = record;
		if (log) {
			console.log("added");
			console.log(record.name);
		}
	}
	return cache[key];
}
const cache = {};
for (const key of ["a", "a", "b"]) {
	console.log(fill(cache, key, {
		get name() {
			console.log("read");
			return key;
		},
		label: key === "a"
	}, key === "a"));
}

```
