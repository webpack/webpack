## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,16] :[16,17] num[18,19] }[20,21] ,[21,22] name[24,29] =[30,31] num[32,33] ;[33,34] function[35,43] name[44,48] ([48,49] )[49,50] {[51,52] return[54,60] num[61,62] ;[62,63] }[64,65] function[66,74] name[75,78] ([78,79] )[79,80] {[81,82] name[84,89] ++/--[89,91] ;[91,92] return[94,100] num[101,102] ;[102,103] }[104,105] function[106,114] name[115,123] ([123,124] )[124,125] {[126,127] if[129,131] ([132,133] !/~[133,134] !/~[134,135] ([135,136] name[136,140] ([140,141] )[141,142] ,[142,143] ([144,145] name[145,151] .[151,152] name[152,153] =[154,155] name[156,160] ([160,161] )[161,162] )[162,163] )[163,164] )[164,165] name[166,169] ([169,170] )[170,171] ;[171,172] return[174,180] name[181,187] .[187,188] name[188,189] +/-[190,191] string[192,195|193,194]=":" +/-[196,197] name[198,203] ;[203,204] }[205,206] function[207,215] name[216,221] ([221,222] )[222,223] {[224,225] name[227,233] .[233,234] name[234,235] =[236,237] num[238,239] ;[239,240] if[242,244] ([245,246] !/~[246,247] !/~[247,248] ([248,249] name[249,255] .[255,256] name[256,257] _=[258,261] name[262,266] ([266,267] )[267,268] )[268,269] )[269,270] name[271,274] ([274,275] )[275,276] ;[276,277] return[279,285] name[286,292] .[292,293] name[293,294] +/-[295,296] string[297,300|298,299]=":" +/-[301,302] name[303,308] ;[308,309] }[310,311] function[312,320] name[321,325] ([325,326] name[326,327] )[327,328] {[329,330] if[332,334] ([335,336] !/~[336,337] !/~[337,338] ([338,339] name[339,343] ([343,344] )[344,345] ,[345,346] name[347,348] .[348,349] name[349,350] ([350,351] )[351,352] )[352,353] )[353,354] name[355,358] ([358,359] )[359,360] ;[360,361] return[363,369] name[370,375] ;[375,376] }[377,378] name[379,386] .[386,387] name[387,390] ([390,391] name[391,399] ([399,400] )[400,401] ,[401,402] name[403,408] ([408,409] )[409,410] ,[410,411] name[412,416] ([416,417] {[417,418] name[419,420] :[420,421] name[422,426] }[427,428] )[428,429] )[429,430] ;[430,431] end=432
```

## parses: tree

```
Program[0,432] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations[0]: VariableDeclarator[4,21]
      id: Identifier[4,10] name="target"
      init: ObjectExpression[13,21]
        properties: Property[15,19] kind="init"
          key: Identifier[15,16] name="y"
          value: Literal[18,19] value=0 raw="0"
    declarations[1]: VariableDeclarator[24,33]
      id: Identifier[24,29] name="calls"
      init: Literal[32,33] value=0 raw="0"
  body[1]: FunctionDeclaration[35,65]
    id: Identifier[44,48] name="make"
    body: BlockStatement[51,65]
      body: ReturnStatement[54,63]
        argument: Literal[61,62] value=1 raw="1"
  body[2]: FunctionDeclaration[66,105]
    id: Identifier[75,78] name="use"
    body: BlockStatement[81,105]
      body[0]: ExpressionStatement[84,92]
        expression: UpdateExpression[84,91] operator="++"
          argument: Identifier[84,89] name="calls"
      body[1]: ReturnStatement[94,103]
        argument: Literal[101,102] value=2 raw="2"
  body[3]: FunctionDeclaration[106,206]
    id: Identifier[115,123] name="sequence"
    body: BlockStatement[126,206]
      body[0]: IfStatement[129,172]
        test: UnaryExpression[133,164] prefix operator="!"
          argument: UnaryExpression[134,164] prefix operator="!"
            argument: SequenceExpression[136,163]
              expressions[0]: CallExpression[136,142]
                callee: Identifier[136,140] name="make"
              expressions[1]: AssignmentExpression[145,162] operator="="
                left: MemberExpression[145,153]
                  object: Identifier[145,151] name="target"
                  property: Identifier[152,153] name="y"
                right: CallExpression[156,162]
                  callee: Identifier[156,160] name="make"
        consequent: ExpressionStatement[166,172]
          expression: CallExpression[166,171]
            callee: Identifier[166,169] name="use"
      body[1]: ReturnStatement[174,204]
        argument: BinaryExpression[181,203] operator="+"
          left: BinaryExpression[181,195] operator="+"
            left: MemberExpression[181,189]
              object: Identifier[181,187] name="target"
              property: Identifier[188,189] name="y"
            right: Literal[192,195] value=":" raw="\":\""
          right: Identifier[198,203] name="calls"
  body[4]: FunctionDeclaration[207,311]
    id: Identifier[216,221] name="shift"
    body: BlockStatement[224,311]
      body[0]: ExpressionStatement[227,240]
        expression: AssignmentExpression[227,239] operator="="
          left: MemberExpression[227,235]
            object: Identifier[227,233] name="target"
            property: Identifier[234,235] name="y"
          right: Literal[238,239] value=0 raw="0"
      body[1]: IfStatement[242,277]
        test: UnaryExpression[246,269] prefix operator="!"
          argument: UnaryExpression[247,269] prefix operator="!"
            argument: AssignmentExpression[249,268] operator="<<="
              left: MemberExpression[249,257]
                object: Identifier[249,255] name="target"
                property: Identifier[256,257] name="y"
              right: CallExpression[262,268]
                callee: Identifier[262,266] name="make"
        consequent: ExpressionStatement[271,277]
          expression: CallExpression[271,276]
            callee: Identifier[271,274] name="use"
      body[2]: ReturnStatement[279,309]
        argument: BinaryExpression[286,308] operator="+"
          left: BinaryExpression[286,300] operator="+"
            left: MemberExpression[286,294]
              object: Identifier[286,292] name="target"
              property: Identifier[293,294] name="y"
            right: Literal[297,300] value=":" raw="\":\""
          right: Identifier[303,308] name="calls"
  body[5]: FunctionDeclaration[312,378]
    id: Identifier[321,325] name="call"
    params: Identifier[326,327] name="t"
    body: BlockStatement[329,378]
      body[0]: IfStatement[332,361]
        test: UnaryExpression[336,353] prefix operator="!"
          argument: UnaryExpression[337,353] prefix operator="!"
            argument: SequenceExpression[339,352]
              expressions[0]: CallExpression[339,345]
                callee: Identifier[339,343] name="make"
              expressions[1]: CallExpression[347,352]
                callee: MemberExpression[347,350]
                  object: Identifier[347,348] name="t"
                  property: Identifier[349,350] name="b"
        consequent: ExpressionStatement[355,361]
          expression: CallExpression[355,360]
            callee: Identifier[355,358] name="use"
      body[1]: ReturnStatement[363,376]
        argument: Identifier[370,375] name="calls"
  body[6]: ExpressionStatement[379,431]
    expression: CallExpression[379,430]
      callee: MemberExpression[379,390]
        object: Identifier[379,386] name="console"
        property: Identifier[387,390] name="log"
      arguments[0]: CallExpression[391,401]
        callee: Identifier[391,399] name="sequence"
      arguments[1]: CallExpression[403,410]
        callee: Identifier[403,408] name="shift"
      arguments[2]: CallExpression[412,429]
        callee: Identifier[412,416] name="call"
        arguments: ObjectExpression[417,428]
          properties: Property[419,426] kind="init"
            key: Identifier[419,420] name="b"
            value: Identifier[422,426] name="make"
```

## prints {"mode":"beautify"}: code

```
var target = { y: 0 }, calls = 0;
function make() {
  return 1;
}
function use() {
  calls++;
  return 2;
}
function sequence() {
  if (!!(make(), target.y = make())) use();
  return target.y + ":" + calls;
}
function shift() {
  target.y = 0;
  if (!!(target.y <<= make())) use();
  return target.y + ":" + calls;
}
function call(t) {
  if (!!(make(), t.b())) use();
  return calls;
}
console.log(sequence(), shift(), call({ b: make }));
```

## prints {"mode":"minify"}: code

```
var target={y:0},calls=0;function make(){return 1}function use(){calls++;return 2}function sequence(){if(!!(make(),target.y=make()))use();return target.y+":"+calls}function shift(){target.y=0;if(!!(target.y<<=make()))use();return target.y+":"+calls}function call(t){if(!!(make(),t.b()))use();return calls}console.log(sequence(),shift(),call({b:make}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var target={y:0},calls=0;function make(){return 1}function use(){return calls++,2}function sequence(){if(make(),target.y=make())use();return target.y+":"+calls}function shift(){target.y=0;if(target.y<<=make())use();return target.y+":"+calls}function call(t){return make(),t.b()&&use(),calls}console.log(sequence(),shift(),call({b:make}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var target={y:0},calls=0;function make(){return 1}function use(){return calls++,2}function sequence(){if(make(),target.y=make())use();return target.y+`:`+calls}function shift(){target.y=0;if(target.y<<=make())use();return target.y+`:`+calls}function call(t){return make(),t.b()&&use(),calls}console.log(sequence(),shift(),call({b:make}));
```

## prints {"mode":"copy"}: code

```
var target = { y: 0 },
	calls = 0;
function make() {
	return 1;
}
function use() {
	calls++;
	return 2;
}
function sequence() {
	if (!!(make(), (target.y = make()))) use();
	return target.y + ":" + calls;
}
function shift() {
	target.y = 0;
	if (!!(target.y <<= make())) use();
	return target.y + ":" + calls;
}
function call(t) {
	if (!!(make(), t.b())) use();
	return calls;
}
console.log(sequence(), shift(), call({ b: make }));

```
