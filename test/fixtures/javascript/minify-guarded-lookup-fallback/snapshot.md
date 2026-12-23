## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] ,[20,21] name[22,26] ,[26,27] name[28,34] )[34,35] {[36,37] var[39,42] name[43,49] ;[49,50] if[52,54] ([55,56] !/~[56,57] name[57,63] )[63,64] return[65,71] ;[71,72] if[74,76] ([77,78] name[78,84] .[84,85] name[85,93] )[93,94] return[95,101] ;[101,102] if[104,106] ([107,108] !/~[108,109] name[109,113] )[113,114] name[115,121] =[122,123] false[124,129] ;[129,130] if[132,134] ([135,136] name[136,142] .[142,143] name[143,153] )[153,154] name[155,159] =[160,161] name[162,168] .[168,169] name[169,179] ;[179,180] if[182,184] ([185,186] name[186,192] .[192,193] name[193,202] )[202,203] name[204,208] =[209,210] name[211,217] .[217,218] name[218,227] ([227,228] name[228,232] )[232,233] ;[233,234] if[236,238] ([239,240] name[240,246] .[246,247] name[247,253] )[253,254] name[255,261] .[261,262] name[262,268] ([268,269] name[269,273] )[273,274] ;[274,275] if[277,279] ([280,281] name[281,287] )[287,288] {[289,290] name[293,299] =[300,301] name[302,308] [[308,309] name[309,313] ][313,314] ;[314,315] if[318,320] ([321,322] name[322,328] ==/!=/===/!==[329,331] null[332,336] )[336,337] name[338,344] =[345,346] name[347,353] .[353,354] name[354,362] ;[362,363] }[365,366] else[367,371] {[372,373] name[376,382] =[383,384] name[385,391] ;[391,392] }[394,395] return[397,403] name[404,410] ;[410,411] }[412,413] const[414,419] name[420,424] =[425,426] {[427,428] name[430,433] name[434,437] ([437,438] )[438,439] {[440,441] name[444,451] .[451,452] name[452,455] ([455,456] string[456,462|457,461]="read" )[462,463] ;[463,464] return[467,473] null[474,478] ;[478,479] }[481,482] ,[482,483] name[485,488] name[489,497] ([497,498] )[498,499] {[500,501] name[504,511] .[511,512] name[512,515] ([515,516] string[516,526|517,525]="fallback" )[526,527] ;[527,528] return[531,537] num[538,539] ;[539,540] }[542,543] ,[543,544] name[546,550] :[550,551] num[552,553] }[554,555] ;[555,556] name[557,564] .[564,565] name[565,568] ([568,569] name[569,573] ([573,574] name[574,578] ,[578,579] string[580,585|581,584]="key" ,[585,586] true[587,591] )[591,592] ,[592,593] name[594,598] ([598,599] name[599,603] ,[603,604] string[605,611|606,610]="zero" ,[611,612] true[613,617] )[617,618] ,[618,619] name[620,624] ([624,625] name[625,629] ,[629,630] string[631,633|632,632]="" ,[633,634] false[635,640] )[640,641] ==/!=/===/!==[642,645] name[646,650] )[650,651] ;[651,652] end=653
```

## parses: tree

```
Program[0,653] sourceType="module"
  body[0]: FunctionDeclaration[0,413]
    id: Identifier[9,13] name="read"
    params[0]: Identifier[14,20] name="record"
    params[1]: Identifier[22,26] name="name"
    params[2]: Identifier[28,34] name="lookup"
    body: BlockStatement[36,413]
      body[0]: VariableDeclaration[39,50] kind="var"
        declarations: VariableDeclarator[43,49]
          id: Identifier[43,49] name="result"
      body[1]: IfStatement[52,72]
        test: UnaryExpression[56,63] prefix operator="!"
          argument: Identifier[57,63] name="record"
        consequent: ReturnStatement[65,72]
      body[2]: IfStatement[74,102]
        test: MemberExpression[78,93]
          object: Identifier[78,84] name="record"
          property: Identifier[85,93] name="disabled"
        consequent: ReturnStatement[95,102]
      body[3]: IfStatement[104,130]
        test: UnaryExpression[108,113] prefix operator="!"
          argument: Identifier[109,113] name="name"
        consequent: ExpressionStatement[115,130]
          expression: AssignmentExpression[115,129] operator="="
            left: Identifier[115,121] name="lookup"
            right: Literal[124,129] value=false raw="false"
      body[4]: IfStatement[132,180]
        test: MemberExpression[136,153]
          object: Identifier[136,142] name="record"
          property: Identifier[143,153] name="defaultKey"
        consequent: ExpressionStatement[155,180]
          expression: AssignmentExpression[155,179] operator="="
            left: Identifier[155,159] name="name"
            right: MemberExpression[162,179]
              object: Identifier[162,168] name="record"
              property: Identifier[169,179] name="defaultKey"
      body[5]: IfStatement[182,234]
        test: MemberExpression[186,202]
          object: Identifier[186,192] name="record"
          property: Identifier[193,202] name="normalize"
        consequent: ExpressionStatement[204,234]
          expression: AssignmentExpression[204,233] operator="="
            left: Identifier[204,208] name="name"
            right: CallExpression[211,233]
              callee: MemberExpression[211,227]
                object: Identifier[211,217] name="record"
                property: Identifier[218,227] name="normalize"
              arguments: Identifier[228,232] name="name"
      body[6]: IfStatement[236,275]
        test: MemberExpression[240,253]
          object: Identifier[240,246] name="record"
          property: Identifier[247,253] name="onRead"
        consequent: ExpressionStatement[255,275]
          expression: CallExpression[255,274]
            callee: MemberExpression[255,268]
              object: Identifier[255,261] name="record"
              property: Identifier[262,268] name="onRead"
            arguments: Identifier[269,273] name="name"
      body[7]: IfStatement[277,395]
        test: Identifier[281,287] name="lookup"
        consequent: BlockStatement[289,366]
          body[0]: ExpressionStatement[293,315]
            expression: AssignmentExpression[293,314] operator="="
              left: Identifier[293,299] name="result"
              right: MemberExpression[302,314] computed
                object: Identifier[302,308] name="record"
                property: Identifier[309,313] name="name"
          body[1]: IfStatement[318,363]
            test: BinaryExpression[322,336] operator="=="
              left: Identifier[322,328] name="result"
              right: Literal[332,336] raw="null"
            consequent: ExpressionStatement[338,363]
              expression: AssignmentExpression[338,362] operator="="
                left: Identifier[338,344] name="result"
                right: MemberExpression[347,362]
                  object: Identifier[347,353] name="record"
                  property: Identifier[354,362] name="fallback"
        alternate: BlockStatement[372,395]
          body: ExpressionStatement[376,392]
            expression: AssignmentExpression[376,391] operator="="
              left: Identifier[376,382] name="result"
              right: Identifier[385,391] name="record"
      body[8]: ReturnStatement[397,411]
        argument: Identifier[404,410] name="result"
  body[1]: VariableDeclaration[414,556] kind="const"
    declarations: VariableDeclarator[420,555]
      id: Identifier[420,424] name="data"
      init: ObjectExpression[427,555]
        properties[0]: Property[430,482] kind="get"
          key: Identifier[434,437] name="key"
          value: FunctionExpression[437,482]
            body: BlockStatement[440,482]
              body[0]: ExpressionStatement[444,464]
                expression: CallExpression[444,463]
                  callee: MemberExpression[444,455]
                    object: Identifier[444,451] name="console"
                    property: Identifier[452,455] name="log"
                  arguments: Literal[456,462] value="read" raw="\"read\""
              body[1]: ReturnStatement[467,479]
                argument: Literal[474,478] raw="null"
        properties[1]: Property[485,543] kind="get"
          key: Identifier[489,497] name="fallback"
          value: FunctionExpression[497,543]
            body: BlockStatement[500,543]
              body[0]: ExpressionStatement[504,528]
                expression: CallExpression[504,527]
                  callee: MemberExpression[504,515]
                    object: Identifier[504,511] name="console"
                    property: Identifier[512,515] name="log"
                  arguments: Literal[516,526] value="fallback" raw="\"fallback\""
              body[1]: ReturnStatement[531,540]
                argument: Literal[538,539] value=7 raw="7"
        properties[2]: Property[546,553] kind="init"
          key: Identifier[546,550] name="zero"
          value: Literal[552,553] value=0 raw="0"
  body[2]: ExpressionStatement[557,652]
    expression: CallExpression[557,651]
      callee: MemberExpression[557,568]
        object: Identifier[557,564] name="console"
        property: Identifier[565,568] name="log"
      arguments[0]: CallExpression[569,592]
        callee: Identifier[569,573] name="read"
        arguments[0]: Identifier[574,578] name="data"
        arguments[1]: Literal[580,585] value="key" raw="\"key\""
        arguments[2]: Literal[587,591] value=true raw="true"
      arguments[1]: CallExpression[594,618]
        callee: Identifier[594,598] name="read"
        arguments[0]: Identifier[599,603] name="data"
        arguments[1]: Literal[605,611] value="zero" raw="\"zero\""
        arguments[2]: Literal[613,617] value=true raw="true"
      arguments[2]: BinaryExpression[620,650] operator="==="
        left: CallExpression[620,641]
          callee: Identifier[620,624] name="read"
          arguments[0]: Identifier[625,629] name="data"
          arguments[1]: Literal[631,633] raw="\"\""
          arguments[2]: Literal[635,640] value=false raw="false"
        right: Identifier[646,650] name="data"
```

## prints {"mode":"beautify"}: code

```
function read(record, name, lookup) {
  var result;
  if (!record) return;
  if (record.disabled) return;
  if (!name) lookup = false;
  if (record.defaultKey) name = record.defaultKey;
  if (record.normalize) name = record.normalize(name);
  if (record.onRead) record.onRead(name);
  if (lookup) {
    result = record[name];
    if (result == null) result = record.fallback;
  } else {
    result = record;
  }
  return result;
}
const data = {
  get key() {
    console.log("read");
    return null;
  },
  get fallback() {
    console.log("fallback");
    return 7;
  },
  zero: 0,
};
console.log(
  read(data, "key", true),
  read(data, "zero", true),
  read(data, "", false) === data
);
```

## prints {"mode":"minify"}: code

```
function read(record,name,lookup){var result;if(!record)return;if(record.disabled)return;if(!name)lookup=false;if(record.defaultKey)name=record.defaultKey;if(record.normalize)name=record.normalize(name);if(record.onRead)record.onRead(name);if(lookup){result=record[name];if(result==null)result=record.fallback}else{result=record}return result}const data={get key(){console.log("read");return null},get fallback(){console.log("fallback");return 7},zero:0};console.log(read(data,"key",true),read(data,"zero",true),read(data,"",false)===data);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(record,name,lookup){var result;if(!record||record.disabled)return;if(!name)lookup=!1;if(record.defaultKey)name=record.defaultKey;if(record.normalize)name=record.normalize(name);if(record.onRead)record.onRead(name);return lookup?(result=record[name])==null&&(result=record.fallback):result=record,result}const data={get key(){return console.log("read"),null},get fallback(){return console.log("fallback"),7},zero:0};console.log(read(data,"key",!0),read(data,"zero",!0),read(data,"",!1)===data);
```

## prints {"mode":"copy"}: code

```
function read(record, name, lookup) {
	var result;
	if (!record) return;
	if (record.disabled) return;
	if (!name) lookup = false;
	if (record.defaultKey) name = record.defaultKey;
	if (record.normalize) name = record.normalize(name);
	if (record.onRead) record.onRead(name);
	if (lookup) {
		result = record[name];
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
const data = {
	get key() {
		console.log("read");
		return null;
	},
	get fallback() {
		console.log("fallback");
		return 7;
	},
	zero: 0
};
console.log(read(data, "key", true), read(data, "zero", true), read(data, "", false) === data);

```
