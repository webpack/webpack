## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,28] )[28,29] {[30,31] var[33,36] name[37,43] ,[43,44] name[45,48] ,[48,49] name[50,58] ;[58,59] if[61,63] ([64,65] !/~[65,66] name[66,71] )[71,72] {[73,74] }[76,77] else[78,82] {[83,84] name[87,93] =[94,95] name[96,101] .[101,102] name[102,108] ;[108,109] if[112,114] ([115,116] name[116,122] ==/!=/===/!==[123,126] name[127,136] )[136,137] {[138,139] name[143,146] =[147,148] name[149,154] .[154,155] name[155,158] ;[158,159] if[163,165] ([166,167] name[167,170] )[170,171] name[172,178] =[179,180] name[181,186] [[186,187] name[187,190] ][190,191] ;[191,192] name[196,204] =[205,206] name[207,212] .[212,213] name[213,221] ;[221,222] if[226,228] ([229,230] name[230,238] &&[239,241] ([242,243] !/~[243,244] name[244,247] ||[248,250] name[251,257] )[257,258] )[258,259] name[260,266] =[267,268] name[269,277] ([277,278] name[278,284] )[284,285] ;[285,286] name[290,295] .[295,296] name[296,302] =[303,304] name[305,311] ;[311,312] }[315,316] }[318,319] return[321,327] name[328,334] ;[334,335] }[336,337] const[338,343] name[344,349] =[350,351] {[352,353] name[355,358] name[359,364] ([364,365] )[365,366] {[367,368] name[371,378] .[378,379] name[379,382] ([382,383] string[383,388|384,387]="get" )[388,389] ;[389,390] return[393,399] num[400,402] ;[402,403] }[405,406] }[407,408] ;[408,409] for[410,413] ([414,415] const[415,420] name[421,424] name[425,427] [[428,429] null[429,433] ,[433,434] string[435,443|436,442]="absent" ,[443,444] string[445,452|446,451]="value" ][452,453] )[453,454] {[455,456] const[458,463] name[464,469] =[470,471] {[472,473] name[474,477] ,[477,478] name[479,487] :[487,488] ([489,490] name[490,494] )[494,495] =>[496,498] name[499,503] ||[504,506] string[507,517|508,516]="fallback" }[518,519] ;[519,520] name[522,529] .[529,530] name[530,533] ([533,534] name[534,540] ([540,541] name[541,546] ,[546,547] name[548,553] )[553,554] ,[554,555] name[556,562] ([562,563] name[563,568] ,[568,569] name[570,575] )[575,576] )[576,577] ;[577,578] }[579,580] name[581,588] .[588,589] name[589,592] ([592,593] name[593,599] ([599,600] null[600,604] ,[604,605] name[606,611] )[611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: FunctionDeclaration[0,337]
    id: Identifier[9,15] name="lookup"
    params[0]: Identifier[16,21] name="entry"
    params[1]: Identifier[23,28] name="table"
    body: BlockStatement[30,337]
      body[0]: VariableDeclaration[33,59] kind="var"
        declarations[0]: VariableDeclarator[37,43]
          id: Identifier[37,43] name="result"
        declarations[1]: VariableDeclarator[45,48]
          id: Identifier[45,48] name="key"
        declarations[2]: VariableDeclarator[50,58]
          id: Identifier[50,58] name="callback"
      body[1]: IfStatement[61,319]
        test: UnaryExpression[65,71] prefix operator="!"
          argument: Identifier[66,71] name="entry"
        consequent: BlockStatement[73,77]
        alternate: BlockStatement[83,319]
          body[0]: ExpressionStatement[87,109]
            expression: AssignmentExpression[87,108] operator="="
              left: Identifier[87,93] name="result"
              right: MemberExpression[96,108]
                object: Identifier[96,101] name="entry"
                property: Identifier[102,108] name="cached"
          body[1]: IfStatement[112,316]
            test: BinaryExpression[116,136] operator="==="
              left: Identifier[116,122] name="result"
              right: Identifier[127,136] name="undefined"
            consequent: BlockStatement[138,316]
              body[0]: ExpressionStatement[143,159]
                expression: AssignmentExpression[143,158] operator="="
                  left: Identifier[143,146] name="key"
                  right: MemberExpression[149,158]
                    object: Identifier[149,154] name="entry"
                    property: Identifier[155,158] name="key"
              body[1]: IfStatement[163,192]
                test: Identifier[167,170] name="key"
                consequent: ExpressionStatement[172,192]
                  expression: AssignmentExpression[172,191] operator="="
                    left: Identifier[172,178] name="result"
                    right: MemberExpression[181,191] computed
                      object: Identifier[181,186] name="table"
                      property: Identifier[187,190] name="key"
              body[2]: ExpressionStatement[196,222]
                expression: AssignmentExpression[196,221] operator="="
                  left: Identifier[196,204] name="callback"
                  right: MemberExpression[207,221]
                    object: Identifier[207,212] name="entry"
                    property: Identifier[213,221] name="callback"
              body[3]: IfStatement[226,286]
                test: LogicalExpression[230,258] operator="&&"
                  left: Identifier[230,238] name="callback"
                  right: LogicalExpression[243,257] operator="||"
                    left: UnaryExpression[243,247] prefix operator="!"
                      argument: Identifier[244,247] name="key"
                    right: Identifier[251,257] name="result"
                consequent: ExpressionStatement[260,286]
                  expression: AssignmentExpression[260,285] operator="="
                    left: Identifier[260,266] name="result"
                    right: CallExpression[269,285]
                      callee: Identifier[269,277] name="callback"
                      arguments: Identifier[278,284] name="result"
              body[4]: ExpressionStatement[290,312]
                expression: AssignmentExpression[290,311] operator="="
                  left: MemberExpression[290,302]
                    object: Identifier[290,295] name="entry"
                    property: Identifier[296,302] name="cached"
                  right: Identifier[305,311] name="result"
      body[2]: ReturnStatement[321,335]
        argument: Identifier[328,334] name="result"
  body[1]: VariableDeclaration[338,409] kind="const"
    declarations: VariableDeclarator[344,408]
      id: Identifier[344,349] name="table"
      init: ObjectExpression[352,408]
        properties: Property[355,406] kind="get"
          key: Identifier[359,364] name="value"
          value: FunctionExpression[364,406]
            body: BlockStatement[367,406]
              body[0]: ExpressionStatement[371,390]
                expression: CallExpression[371,389]
                  callee: MemberExpression[371,382]
                    object: Identifier[371,378] name="console"
                    property: Identifier[379,382] name="log"
                  arguments: Literal[383,388] value="get" raw="\"get\""
              body[1]: ReturnStatement[393,403]
                argument: Literal[400,402] value=42 raw="42"
  body[2]: ForOfStatement[410,580]
    left: VariableDeclaration[415,424] kind="const"
      declarations: VariableDeclarator[421,424]
        id: Identifier[421,424] name="key"
    right: ArrayExpression[428,453]
      elements[0]: Literal[429,433] raw="null"
      elements[1]: Literal[435,443] value="absent" raw="\"absent\""
      elements[2]: Literal[445,452] value="value" raw="\"value\""
    body: BlockStatement[455,580]
      body[0]: VariableDeclaration[458,520] kind="const"
        declarations: VariableDeclarator[464,519]
          id: Identifier[464,469] name="entry"
          init: ObjectExpression[472,519]
            properties[0]: Property[474,477] shorthand kind="init"
              key: Identifier[474,477] name="key"
              value: Identifier[474,477] name="key"
            properties[1]: Property[479,517] kind="init"
              key: Identifier[479,487] name="callback"
              value: ArrowFunctionExpression[489,517] expression
                params: Identifier[490,494] name="item"
                body: LogicalExpression[499,517] operator="||"
                  left: Identifier[499,503] name="item"
                  right: Literal[507,517] value="fallback" raw="\"fallback\""
      body[1]: ExpressionStatement[522,578]
        expression: CallExpression[522,577]
          callee: MemberExpression[522,533]
            object: Identifier[522,529] name="console"
            property: Identifier[530,533] name="log"
          arguments[0]: CallExpression[534,554]
            callee: Identifier[534,540] name="lookup"
            arguments[0]: Identifier[541,546] name="entry"
            arguments[1]: Identifier[548,553] name="table"
          arguments[1]: CallExpression[556,576]
            callee: Identifier[556,562] name="lookup"
            arguments[0]: Identifier[563,568] name="entry"
            arguments[1]: Identifier[570,575] name="table"
  body[3]: ExpressionStatement[581,614]
    expression: CallExpression[581,613]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments: CallExpression[593,612]
        callee: Identifier[593,599] name="lookup"
        arguments[0]: Literal[600,604] raw="null"
        arguments[1]: Identifier[606,611] name="table"
```

## prints {"mode":"beautify"}: code

```
function lookup(entry, table) {
  var result, key, callback;
  if (!entry) {} else {
    result = entry.cached;
    if (result === undefined) {
      key = entry.key;
      if (key) result = table[key];
      callback = entry.callback;
      if (callback && (!key || result)) result = callback(result);
      entry.cached = result;
    }
  }
  return result;
}
const table =
  {
    get value() {
      console.log("get");
      return 42;
    }
  };
for (const key of [null, "absent", "value"]) {
  const entry = { key: key, callback: item => item || "fallback" };
  console.log(lookup(entry, table), lookup(entry, table));
}
console.log(lookup(null, table));
```

## prints {"mode":"minify"}: code

```
function lookup(entry,table){var result,key,callback;if(!entry){}else{result=entry.cached;if(result===undefined){key=entry.key;if(key)result=table[key];callback=entry.callback;if(callback&&(!key||result))result=callback(result);entry.cached=result}}return result}const table={get value(){console.log("get");return 42}};for(const key of[null,"absent","value"]){const entry={key:key,callback:item=>item||"fallback"};console.log(lookup(entry,table),lookup(entry,table))}console.log(lookup(null,table));
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function lookup(entry,table){var result,key,callback;if(entry)if((result=entry.cached)===void 0){key=entry.key,key&&(result=table[key]);if((callback=entry.callback)&&(!key||result))result=callback(result);entry.cached=result}return result}let table={get value(){return console.log("get"),42}};for(let key of[null,"absent","value"]){let entry={key:key,callback:item=>item||"fallback"};console.log(lookup(entry,table),lookup(entry,table))}console.log(lookup(null,table));
```

## prints {"mode":"copy"}: code

```
function lookup(entry, table) {
	var result, key, callback;
	if (!entry) {
	} else {
		result = entry.cached;
		if (result === undefined) {
			key = entry.key;
			if (key) result = table[key];
			callback = entry.callback;
			if (callback && (!key || result)) result = callback(result);
			entry.cached = result;
		}
	}
	return result;
}
const table = {
	get value() {
		console.log("get");
		return 42;
	}
};
for (const key of [null, "absent", "value"]) {
	const entry = { key, callback: (item) => item || "fallback" };
	console.log(lookup(entry, table), lookup(entry, table));
}
console.log(lookup(null, table));

```
