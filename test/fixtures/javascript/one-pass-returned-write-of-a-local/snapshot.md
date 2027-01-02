## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,41] =[42,43] name[44,48] .[48,49] name[49,53] ;[53,54] return[56,62] name[63,67] ;[67,68] }[69,70] function[71,79] name[80,89] ([89,90] name[90,95] )[95,96] {[97,98] name[100,105] =[106,107] name[108,114] ([114,115] name[115,120] )[120,121] .[121,122] name[122,133] ([133,134] )[134,135] ;[135,136] return[138,144] name[145,150] ;[150,151] }[152,153] function[154,162] name[163,170] ([170,171] name[171,176] )[176,177] {[178,179] return[181,187] ([188,189] name[189,194] =[195,196] name[197,202] *[203,204] num[205,206] )[206,207] ;[207,208] }[209,210] function[211,219] name[220,226] ([226,227] name[227,232] ,[232,233] name[234,238] )[238,239] {[240,241] return[243,249] name[250,254] ?[255,256] ([257,258] name[258,263] =[264,265] name[266,271] +/-[272,273] num[274,275] )[275,276] :[277,278] name[279,284] ;[284,285] }[286,287] function[288,296] name[297,306] ([306,307] name[307,312] )[312,313] {[314,315] try[317,320] {[321,322] name[325,330] =[331,332] name[333,338] +/-[339,340] num[341,342] ;[342,343] return[346,352] name[353,358] ;[358,359] }[361,362] finally[363,370] {[371,372] name[375,378] .[378,379] name[379,383] ([383,384] name[384,389] )[389,390] ;[390,391] }[393,394] }[395,396] function[397,405] name[406,414] ([414,415] name[415,420] )[420,421] {[422,423] var[425,428] name[429,433] =[434,435] ([436,437] )[437,438] =>[439,441] name[442,447] ;[447,448] name[450,455] =[456,457] name[458,463] +/-[464,465] num[466,467] ;[467,468] name[470,473] .[473,474] name[474,478] ([478,479] name[479,483] ([483,484] )[484,485] )[485,486] ;[486,487] return[489,495] name[496,501] ;[501,502] }[503,504] function[505,513] name[514,518] ([518,519] name[519,524] )[524,525] {[526,527] return[529,535] name[536,541] ||[542,544] ([545,546] name[546,551] =[552,553] name[554,560] ([560,561] name[561,564] .[564,565] name[565,571] )[571,572] )[572,573] ;[573,574] }[575,576] function[577,585] name[586,592] ([592,593] name[593,598] ,[598,599] name[600,605] )[605,606] {[607,608] return[610,616] name[617,622] ||[623,625] ([626,627] name[627,632] =[633,634] name[635,640] +/-[641,642] num[643,644] )[644,645] ;[645,646] }[647,648] function[649,657] name[658,663] ([663,664] )[664,665] {[666,667] var[669,672] name[673,677] =[678,679] name[680,683] .[683,684] name[684,690] ;[690,691] name[693,696] .[696,697] name[697,701] ([701,702] name[702,706] )[706,707] ;[707,708] return[710,716] ([717,718] name[718,722] =[723,724] name[725,729] +/-[730,731] num[732,734] )[734,735] ;[735,736] }[737,738] name[739,746] .[746,747] name[747,750] ([750,751] name[753,757] ([757,758] {[758,759] name[760,764] :[764,765] {[766,767] name[768,770] :[770,771] num[772,773] }[774,775] }[776,777] )[777,778] ,[778,779] name[781,790] ([790,791] string[791,794|792,793]="a" )[794,795] ,[795,796] name[798,805] ([805,806] num[806,807] )[807,808] ,[808,809] name[811,817] ([817,818] num[818,819] ,[819,820] true[821,825] )[825,826] ,[826,827] name[829,835] ([835,836] num[836,837] ,[837,838] false[839,844] )[844,845] ,[845,846] name[848,857] ([857,858] num[858,859] )[859,860] ,[860,861] name[863,871] ([871,872] num[872,873] )[873,874] ,[874,875] name[877,882] ([882,883] )[883,884] ,[884,885] name[887,891] ([891,892] string[892,894|893,893]="" )[894,895] ,[895,896] name[898,904] ([904,905] num[905,906] ,[906,907] num[908,909] )[909,910] ,[910,911] name[913,916] )[917,918] ;[918,919] end=920
```

## parses: tree

```
Program[0,920] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,70]
    id: Identifier[23,27] name="next"
    params: Identifier[28,32] name="node"
    body: BlockStatement[34,70]
      body[0]: ExpressionStatement[37,54]
        expression: AssignmentExpression[37,53] operator="="
          left: Identifier[37,41] name="node"
          right: MemberExpression[44,53]
            object: Identifier[44,48] name="node"
            property: Identifier[49,53] name="next"
      body[1]: ReturnStatement[56,68]
        argument: Identifier[63,67] name="node"
  body[2]: FunctionDeclaration[71,153]
    id: Identifier[80,89] name="transform"
    params: Identifier[90,95] name="value"
    body: BlockStatement[97,153]
      body[0]: ExpressionStatement[100,136]
        expression: AssignmentExpression[100,135] operator="="
          left: Identifier[100,105] name="value"
          right: CallExpression[108,135]
            callee: MemberExpression[108,133]
              object: CallExpression[108,121]
                callee: Identifier[108,114] name="String"
                arguments: Identifier[115,120] name="value"
              property: Identifier[122,133] name="toUpperCase"
      body[1]: ReturnStatement[138,151]
        argument: Identifier[145,150] name="value"
  body[3]: FunctionDeclaration[154,210]
    id: Identifier[163,170] name="written"
    params: Identifier[171,176] name="value"
    body: BlockStatement[178,210]
      body: ReturnStatement[181,208]
        argument: AssignmentExpression[189,206] operator="="
          left: Identifier[189,194] name="value"
          right: BinaryExpression[197,206] operator="*"
            left: Identifier[197,202] name="value"
            right: Literal[205,206] value=2 raw="2"
  body[4]: FunctionDeclaration[211,287]
    id: Identifier[220,226] name="branch"
    params[0]: Identifier[227,232] name="value"
    params[1]: Identifier[234,238] name="flag"
    body: BlockStatement[240,287]
      body: ReturnStatement[243,285]
        argument: ConditionalExpression[250,284]
          test: Identifier[250,254] name="flag"
          consequent: AssignmentExpression[258,275] operator="="
            left: Identifier[258,263] name="value"
            right: BinaryExpression[266,275] operator="+"
              left: Identifier[266,271] name="value"
              right: Literal[274,275] value=1 raw="1"
          alternate: Identifier[279,284] name="value"
  body[5]: FunctionDeclaration[288,396]
    id: Identifier[297,306] name="finalized"
    params: Identifier[307,312] name="value"
    body: BlockStatement[314,396]
      body: TryStatement[317,394]
        block: BlockStatement[321,362]
          body[0]: ExpressionStatement[325,343]
            expression: AssignmentExpression[325,342] operator="="
              left: Identifier[325,330] name="value"
              right: BinaryExpression[333,342] operator="+"
                left: Identifier[333,338] name="value"
                right: Literal[341,342] value=1 raw="1"
          body[1]: ReturnStatement[346,359]
            argument: Identifier[353,358] name="value"
        finalizer: BlockStatement[371,394]
          body: ExpressionStatement[375,391]
            expression: CallExpression[375,390]
              callee: MemberExpression[375,383]
                object: Identifier[375,378] name="log"
                property: Identifier[379,383] name="push"
              arguments: Identifier[384,389] name="value"
  body[6]: FunctionDeclaration[397,504]
    id: Identifier[406,414] name="captured"
    params: Identifier[415,420] name="value"
    body: BlockStatement[422,504]
      body[0]: VariableDeclaration[425,448] kind="var"
        declarations: VariableDeclarator[429,447]
          id: Identifier[429,433] name="read"
          init: ArrowFunctionExpression[436,447] expression
            body: Identifier[442,447] name="value"
      body[1]: ExpressionStatement[450,468]
        expression: AssignmentExpression[450,467] operator="="
          left: Identifier[450,455] name="value"
          right: BinaryExpression[458,467] operator="+"
            left: Identifier[458,463] name="value"
            right: Literal[466,467] value=1 raw="1"
      body[2]: ExpressionStatement[470,487]
        expression: CallExpression[470,486]
          callee: MemberExpression[470,478]
            object: Identifier[470,473] name="log"
            property: Identifier[474,478] name="push"
          arguments: CallExpression[479,485]
            callee: Identifier[479,483] name="read"
      body[3]: ReturnStatement[489,502]
        argument: Identifier[496,501] name="value"
  body[7]: FunctionDeclaration[505,576]
    id: Identifier[514,518] name="lazy"
    params: Identifier[519,524] name="value"
    body: BlockStatement[526,576]
      body: ReturnStatement[529,574]
        argument: LogicalExpression[536,573] operator="||"
          left: Identifier[536,541] name="value"
          right: AssignmentExpression[546,572] operator="="
            left: Identifier[546,551] name="value"
            right: CallExpression[554,572]
              callee: Identifier[554,560] name="String"
              arguments: MemberExpression[561,571]
                object: Identifier[561,564] name="log"
                property: Identifier[565,571] name="length"
  body[8]: FunctionDeclaration[577,648]
    id: Identifier[586,592] name="summed"
    params[0]: Identifier[593,598] name="value"
    params[1]: Identifier[600,605] name="other"
    body: BlockStatement[607,648]
      body: ReturnStatement[610,646]
        argument: LogicalExpression[617,645] operator="||"
          left: Identifier[617,622] name="value"
          right: AssignmentExpression[627,644] operator="="
            left: Identifier[627,632] name="value"
            right: BinaryExpression[635,644] operator="+"
              left: Identifier[635,640] name="other"
              right: Literal[643,644] value=1 raw="1"
  body[9]: FunctionDeclaration[649,738]
    id: Identifier[658,663] name="local"
    body: BlockStatement[666,738]
      body[0]: VariableDeclaration[669,691] kind="var"
        declarations: VariableDeclarator[673,690]
          id: Identifier[673,677] name="kept"
          init: MemberExpression[680,690]
            object: Identifier[680,683] name="log"
            property: Identifier[684,690] name="length"
      body[1]: ExpressionStatement[693,708]
        expression: CallExpression[693,707]
          callee: MemberExpression[693,701]
            object: Identifier[693,696] name="log"
            property: Identifier[697,701] name="push"
          arguments: Identifier[702,706] name="kept"
      body[2]: ReturnStatement[710,736]
        argument: AssignmentExpression[718,734] operator="="
          left: Identifier[718,722] name="kept"
          right: BinaryExpression[725,734] operator="+"
            left: Identifier[725,729] name="kept"
            right: Literal[732,734] value=10 raw="10"
  body[10]: ExpressionStatement[739,919]
    expression: CallExpression[739,918]
      callee: MemberExpression[739,750]
        object: Identifier[739,746] name="console"
        property: Identifier[747,750] name="log"
      arguments[0]: CallExpression[753,778]
        callee: Identifier[753,757] name="next"
        arguments: ObjectExpression[758,777]
          properties: Property[760,775] kind="init"
            key: Identifier[760,764] name="next"
            value: ObjectExpression[766,775]
              properties: Property[768,773] kind="init"
                key: Identifier[768,770] name="id"
                value: Literal[772,773] value=1 raw="1"
      arguments[1]: CallExpression[781,795]
        callee: Identifier[781,790] name="transform"
        arguments: Literal[791,794] value="a" raw="\"a\""
      arguments[2]: CallExpression[798,808]
        callee: Identifier[798,805] name="written"
        arguments: Literal[806,807] value=3 raw="3"
      arguments[3]: CallExpression[811,826]
        callee: Identifier[811,817] name="branch"
        arguments[0]: Literal[818,819] value=1 raw="1"
        arguments[1]: Literal[821,825] value=true raw="true"
      arguments[4]: CallExpression[829,845]
        callee: Identifier[829,835] name="branch"
        arguments[0]: Literal[836,837] value=1 raw="1"
        arguments[1]: Literal[839,844] value=false raw="false"
      arguments[5]: CallExpression[848,860]
        callee: Identifier[848,857] name="finalized"
        arguments: Literal[858,859] value=5 raw="5"
      arguments[6]: CallExpression[863,874]
        callee: Identifier[863,871] name="captured"
        arguments: Literal[872,873] value=7 raw="7"
      arguments[7]: CallExpression[877,884]
        callee: Identifier[877,882] name="local"
      arguments[8]: CallExpression[887,895]
        callee: Identifier[887,891] name="lazy"
        arguments: Literal[892,894] raw="\"\""
      arguments[9]: CallExpression[898,910]
        callee: Identifier[898,904] name="summed"
        arguments[0]: Literal[905,906] value=0 raw="0"
        arguments[1]: Literal[908,909] value=2 raw="2"
      arguments[10]: Identifier[913,916] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function next(node) {
  node = node.next;
  return node;
}
function transform(value) {
  value = String(value).toUpperCase();
  return value;
}
function written(value) {
  return value = value * 2;
}
function branch(value, flag) {
  return flag ? value = value + 1 : value;
}
function finalized(value) {
  try {
    value = value + 1;
    return value;
  } finally {
    log.push(value);
  }
}
function captured(value) {
  var read = () => value;
  value = value + 1;
  log.push(read());
  return value;
}
function lazy(value) {
  return value || (value = String(log.length));
}
function summed(value, other) {
  return value || (value = other + 1);
}
function local() {
  var kept = log.length;
  log.push(kept);
  return kept = kept + 10;
}
console.log(
  next({ next: { id: 1 } }),
  transform("a"),
  written(3),
  branch(1, true),
  branch(1, false),
  finalized(5),
  captured(7),
  local(),
  lazy(""),
  summed(0, 2),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];function next(node){node=node.next;return node}function transform(value){value=String(value).toUpperCase();return value}function written(value){return value=value*2}function branch(value,flag){return flag?value=value+1:value}function finalized(value){try{value=value+1;return value}finally{log.push(value)}}function captured(value){var read=()=>value;value=value+1;log.push(read());return value}function lazy(value){return value||(value=String(log.length))}function summed(value,other){return value||(value=other+1)}function local(){var kept=log.length;log.push(kept);return kept=kept+10}console.log(next({next:{id:1}}),transform("a"),written(3),branch(1,true),branch(1,false),finalized(5),captured(7),local(),lazy(""),summed(0,2),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function next(node){return node.next}function transform(value){return String(value).toUpperCase()}function written(value){return value*2}function branch(value,flag){return flag?value+1:value}function finalized(value){try{return value+=1}finally{log.push(value)}}function captured(value){return value+=1,log.push(value),value}function lazy(value){return value||String(log.length)}function summed(value,other){return value||other+1}function local(){var kept=log.length;return log.push(kept),kept+10}console.log(next({next:{id:1}}),transform("a"),written(3),branch(1,!0),branch(1,!1),finalized(5),captured(7),local(),lazy(""),summed(0,2),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function next(e){return e.next}function transform(e){return String(e).toUpperCase()}function written(e){return e*2}function branch(e,u){return u?e+1:e}function finalized(e){try{return e+=1}finally{log.push(e)}}function captured(e){return e+=1,log.push(e),e}function lazy(e){return e||String(log.length)}function summed(e,u){return e||u+1}function local(){var e=log.length;return log.push(e),e+10}console.log(next({next:{id:1}}),transform("a"),written(3),branch(1,!0),branch(1,!1),finalized(5),captured(7),local(),lazy(""),summed(0,2),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function next(node) {
	node = node.next;
	return node;
}
function transform(value) {
	value = String(value).toUpperCase();
	return value;
}
function written(value) {
	return (value = value * 2);
}
function branch(value, flag) {
	return flag ? (value = value + 1) : value;
}
function finalized(value) {
	try {
		value = value + 1;
		return value;
	} finally {
		log.push(value);
	}
}
function captured(value) {
	var read = () => value;
	value = value + 1;
	log.push(read());
	return value;
}
function lazy(value) {
	return value || (value = String(log.length));
}
function summed(value, other) {
	return value || (value = other + 1);
}
function local() {
	var kept = log.length;
	log.push(kept);
	return (kept = kept + 10);
}
console.log(
	next({ next: { id: 1 } }),
	transform("a"),
	written(3),
	branch(1, true),
	branch(1, false),
	finalized(5),
	captured(7),
	local(),
	lazy(""),
	summed(0, 2),
	log
);

```
