## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,82] ;[82,83] comment[84,109|86,109|84,86]// function[110,118] name[119,122] ([122,123] name[123,124] ,[124,125] name[126,127] ,[127,128] name[129,130] )[130,131] {[132,133] var[135,138] name[139,140] =[141,142] name[143,144] <</>>/>>>[145,147] num[148,149] ,[149,150] name[151,152] ;[152,153] name[155,156] =[157,158] name[159,160] <</>>/>>>[161,163] num[164,165] ;[165,166] name[168,175] .[175,176] name[176,179] ([179,180] name[180,181] ,[181,182] name[183,184] ,[184,185] ([186,187] name[187,188] <</>>/>>>[189,191] num[192,193] )[193,194] |[195,196] num[197,198] ,[198,199] num[200,201] |[202,203] ([204,205] name[205,206] <</>>/>>>[207,209] num[210,211] )[211,212] ,[212,213] ([214,215] name[215,216] <</>>/>>>[217,219] num[220,221] )[221,222] +/-[223,224] num[225,226] )[226,227] ;[227,228] name[230,237] .[237,238] name[238,241] ([241,242] name[242,243] ?[244,245] name[246,247] <</>>/>>>[248,250] num[251,252] :[253,254] name[255,256] ,[256,257] name[258,259] &&[260,262] name[263,264] <</>>/>>>[265,267] num[268,269] ,[269,270] ([271,272] name[272,273] ,[273,274] name[275,276] <</>>/>>>[277,279] num[280,281] )[281,282] ,[282,283] [[284,285] name[285,286] <</>>/>>>[287,289] num[290,291] ][291,292] ,[292,293] `[294,295] template[295,295] ${[295,297] name[297,298] <</>>/>>>[299,301] num[302,303] }[303,304] template[304,304] `[304,305] )[305,306] ;[306,307] name[309,316] .[316,317] name[317,320] ([320,321] {[321,322] name[323,324] :[324,325] name[326,327] <</>>/>>>[328,330] num[331,332] }[333,334] ,[334,335] new[336,339] name[340,346] ([346,347] name[347,348] <</>>/>>>[349,351] num[352,353] )[353,354] )[354,355] ;[355,356] if[358,360] ([361,362] name[362,363] )[363,364] return[365,371] name[372,373] <</>>/>>>[374,376] num[377,378] ;[378,379] if[381,383] ([384,385] name[385,386] )[386,387] throw[388,393] name[394,395] <</>>/>>>[396,398] num[399,400] ;[400,401] name[403,404] =[405,406] name[407,408] <</>>/>>>[409,411] num[412,413] ;[413,414] name[416,423] .[423,424] name[424,427] ([427,428] name[428,429] ,[429,430] ([431,432] name[432,433] <</>>/>>>[434,436] num[437,438] )[438,439] *[440,441] num[442,443] ,[443,444] name[445,446] <</>>/>>>[447,449] num[450,451] ,[451,452] +/-[453,454] ([454,455] name[455,456] <</>>/>>>[457,459] num[460,461] )[461,462] )[462,463] ;[463,464] }[465,466] name[467,474] .[474,475] name[475,478] ([478,479] name[479,482] ([482,483] +/-[483,484] num[484,487] ,[487,488] num[489,490] ,[490,491] num[492,493] )[493,494] ,[494,495] name[496,499] ([499,500] num[500,503] ,[503,504] num[505,506] ,[506,507] num[508,509] )[509,510] )[510,511] ;[511,512] try[513,516] {[517,518] name[519,522] ([522,523] num[523,526] ,[526,527] num[528,529] ,[529,530] num[531,532] )[532,533] ;[533,534] }[535,536] catch[537,542] ([543,544] name[544,545] )[545,546] {[547,548] name[549,556] .[556,557] name[557,560] ([560,561] name[561,562] )[562,563] ;[563,564] }[565,566] end=567
```

## parses: tree

```
Program[0,567] sourceType="module"
  body[0]: VariableDeclaration[77,83] kind="var"
    declarations: VariableDeclarator[81,82]
      id: Identifier[81,82] name="g"
  body[1]: FunctionDeclaration[110,466]
    id: Identifier[119,122] name="run"
    params[0]: Identifier[123,124] name="x"
    params[1]: Identifier[126,127] name="c"
    params[2]: Identifier[129,130] name="d"
    body: BlockStatement[132,466]
      body[0]: VariableDeclaration[135,153] kind="var"
        declarations[0]: VariableDeclarator[139,149]
          id: Identifier[139,140] name="y"
          init: BinaryExpression[143,149] operator="<<"
            left: Identifier[143,144] name="x"
            right: Literal[148,149] value=0 raw="0"
        declarations[1]: VariableDeclarator[151,152]
          id: Identifier[151,152] name="z"
      body[1]: ExpressionStatement[155,166]
        expression: AssignmentExpression[155,165] operator="="
          left: Identifier[155,156] name="z"
          right: BinaryExpression[159,165] operator=">>"
            left: Identifier[159,160] name="x"
            right: Literal[164,165] value=0 raw="0"
      body[2]: ExpressionStatement[168,228]
        expression: CallExpression[168,227]
          callee: MemberExpression[168,179]
            object: Identifier[168,175] name="console"
            property: Identifier[176,179] name="log"
          arguments[0]: Identifier[180,181] name="y"
          arguments[1]: Identifier[183,184] name="z"
          arguments[2]: BinaryExpression[186,198] operator="|"
            left: BinaryExpression[187,193] operator="<<"
              left: Identifier[187,188] name="x"
              right: Literal[192,193] value=0 raw="0"
            right: Literal[197,198] value=1 raw="1"
          arguments[3]: BinaryExpression[200,212] operator="|"
            left: Literal[200,201] value=1 raw="1"
            right: BinaryExpression[205,211] operator="<<"
              left: Identifier[205,206] name="x"
              right: Literal[210,211] value=0 raw="0"
          arguments[4]: BinaryExpression[214,226] operator="+"
            left: BinaryExpression[215,221] operator="<<"
              left: Identifier[215,216] name="x"
              right: Literal[220,221] value=0 raw="0"
            right: Literal[225,226] value=1 raw="1"
      body[3]: ExpressionStatement[230,307]
        expression: CallExpression[230,306]
          callee: MemberExpression[230,241]
            object: Identifier[230,237] name="console"
            property: Identifier[238,241] name="log"
          arguments[0]: ConditionalExpression[242,256]
            test: Identifier[242,243] name="c"
            consequent: BinaryExpression[246,252] operator="<<"
              left: Identifier[246,247] name="x"
              right: Literal[251,252] value=0 raw="0"
            alternate: Identifier[255,256] name="d"
          arguments[1]: LogicalExpression[258,269] operator="&&"
            left: Identifier[258,259] name="c"
            right: BinaryExpression[263,269] operator=">>"
              left: Identifier[263,264] name="x"
              right: Literal[268,269] value=0 raw="0"
          arguments[2]: SequenceExpression[272,281]
            expressions[0]: Identifier[272,273] name="d"
            expressions[1]: BinaryExpression[275,281] operator="<<"
              left: Identifier[275,276] name="x"
              right: Literal[280,281] value=0 raw="0"
          arguments[3]: ArrayExpression[284,292]
            elements: BinaryExpression[285,291] operator="<<"
              left: Identifier[285,286] name="x"
              right: Literal[290,291] value=0 raw="0"
          arguments[4]: TemplateLiteral[294,305]
            quasis[0]: TemplateElement[295,295] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[304,304] value={"raw":"","cooked":""} tail
            expressions: BinaryExpression[297,303] operator=">>"
              left: Identifier[297,298] name="x"
              right: Literal[302,303] value=0 raw="0"
      body[4]: ExpressionStatement[309,356]
        expression: CallExpression[309,355]
          callee: MemberExpression[309,320]
            object: Identifier[309,316] name="console"
            property: Identifier[317,320] name="log"
          arguments[0]: ObjectExpression[321,334]
            properties: Property[323,332] kind="init"
              key: Identifier[323,324] name="p"
              value: BinaryExpression[326,332] operator="<<"
                left: Identifier[326,327] name="x"
                right: Literal[331,332] value=0 raw="0"
          arguments[1]: NewExpression[336,354]
            callee: Identifier[340,346] name="Number"
            arguments: BinaryExpression[347,353] operator="<<"
              left: Identifier[347,348] name="x"
              right: Literal[352,353] value=0 raw="0"
      body[5]: IfStatement[358,379]
        test: Identifier[362,363] name="c"
        consequent: ReturnStatement[365,379]
          argument: BinaryExpression[372,378] operator="<<"
            left: Identifier[372,373] name="x"
            right: Literal[377,378] value=0 raw="0"
      body[6]: IfStatement[381,401]
        test: Identifier[385,386] name="d"
        consequent: ThrowStatement[388,401]
          argument: BinaryExpression[394,400] operator=">>"
            left: Identifier[394,395] name="x"
            right: Literal[399,400] value=0 raw="0"
      body[7]: ExpressionStatement[403,414]
        expression: AssignmentExpression[403,413] operator="="
          left: Identifier[403,404] name="g"
          right: BinaryExpression[407,413] operator="<<"
            left: Identifier[407,408] name="x"
            right: Literal[412,413] value=0 raw="0"
      body[8]: ExpressionStatement[416,464]
        expression: CallExpression[416,463]
          callee: MemberExpression[416,427]
            object: Identifier[416,423] name="console"
            property: Identifier[424,427] name="log"
          arguments[0]: Identifier[428,429] name="g"
          arguments[1]: BinaryExpression[431,443] operator="*"
            left: BinaryExpression[432,438] operator="<<"
              left: Identifier[432,433] name="x"
              right: Literal[437,438] value=0 raw="0"
            right: Literal[442,443] value=2 raw="2"
          arguments[2]: BinaryExpression[445,451] operator="<<"
            left: Identifier[445,446] name="x"
            right: Literal[450,451] value=0 raw="0"
          arguments[3]: UnaryExpression[453,462] prefix operator="-"
            argument: BinaryExpression[455,461] operator=">>"
              left: Identifier[455,456] name="x"
              right: Literal[460,461] value=0 raw="0"
  body[2]: ExpressionStatement[467,512]
    expression: CallExpression[467,511]
      callee: MemberExpression[467,478]
        object: Identifier[467,474] name="console"
        property: Identifier[475,478] name="log"
      arguments[0]: CallExpression[479,494]
        callee: Identifier[479,482] name="run"
        arguments[0]: UnaryExpression[483,487] prefix operator="-"
          argument: Literal[484,487] value=3.7 raw="3.7"
        arguments[1]: Literal[489,490] value=0 raw="0"
        arguments[2]: Literal[492,493] value=0 raw="0"
      arguments[1]: CallExpression[496,510]
        callee: Identifier[496,499] name="run"
        arguments[0]: Literal[500,503] value=5.5 raw="5.5"
        arguments[1]: Literal[505,506] value=1 raw="1"
        arguments[2]: Literal[508,509] value=0 raw="0"
  body[3]: TryStatement[513,566]
    block: BlockStatement[517,536]
      body: ExpressionStatement[519,534]
        expression: CallExpression[519,533]
          callee: Identifier[519,522] name="run"
          arguments[0]: Literal[523,526] value=2.2 raw="2.2"
          arguments[1]: Literal[528,529] value=0 raw="0"
          arguments[2]: Literal[531,532] value=1 raw="1"
    handler: CatchClause[537,566]
      param: Identifier[544,545] name="e"
      body: BlockStatement[547,566]
        body: ExpressionStatement[549,564]
          expression: CallExpression[549,563]
            callee: MemberExpression[549,560]
              object: Identifier[549,556] name="console"
              property: Identifier[557,560] name="log"
            arguments: Identifier[561,562] name="e"
```

## prints {"mode":"beautify"}: code

```
var g;
function run(x, c, d) {
  var y = x << 0, z;
  z = x >> 0;
  console.log(y, z, x << 0 | 1, 1 | x << 0, (x << 0) + 1);
  console.log(c ? x << 0 : d, c && x >> 0, (d, x << 0), [x << 0], `${x >> 0}`);
  console.log({ p: x << 0 }, new Number(x << 0));
  if (c) return x << 0;
  if (d) throw x >> 0;
  g = x << 0;
  console.log(g, (x << 0) * 2, x << 0, -(x >> 0));
}
console.log(run(-3.7, 0, 0), run(5.5, 1, 0));
try {
  run(2.2, 0, 1);
} catch (e) {
  console.log(e);
}
```

## prints {"mode":"minify"}: code

```
var g;function run(x,c,d){var y=x<<0,z;z=x>>0;console.log(y,z,x<<0|1,1|x<<0,(x<<0)+1);console.log(c?x<<0:d,c&&x>>0,(d,x<<0),[x<<0],`${x>>0}`);console.log({p:x<<0},new Number(x<<0));if(c)return x<<0;if(d)throw x>>0;g=x<<0;console.log(g,(x<<0)*2,x<<0,-(x>>0))}console.log(run(-3.7,0,0),run(5.5,1,0));try{run(2.2,0,1)}catch(e){console.log(e)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var g;function run(x,c,d){console.log(x|0,x|0,x|0|1,1|x<<0,(x<<0)+1),console.log(c?x|0:d,c&&x|0,x|0,[x|0],`${x|0}`),console.log({p:x|0},new Number(x|0));if(c)return x|0;if(d)throw x|0;g=x|0,console.log(g,(x<<0)*2,x|0,-(x>>0))}console.log(run(-3.7,0,0),run(5.5,1,0));try{run(2.2,0,1)}catch(e){console.log(e)}
```

## prints {"mode":"copy"}: code

```
// A shift by zero prints as `|0` only where its place binds looser than `|`
var g;
// or is the left of one.
function run(x, c, d) {
	var y = x << 0, z;
	z = x >> 0;
	console.log(y, z, (x << 0) | 1, 1 | (x << 0), (x << 0) + 1);
	console.log(c ? x << 0 : d, c && x >> 0, (d, x << 0), [x << 0], `${x >> 0}`);
	console.log({ p: x << 0 }, new Number(x << 0));
	if (c) return x << 0;
	if (d) throw x >> 0;
	g = x << 0;
	console.log(g, (x << 0) * 2, x << 0, -(x >> 0));
}
console.log(run(-3.7, 0, 0), run(5.5, 1, 0));
try { run(2.2, 0, 1); } catch (e) { console.log(e); }

```
