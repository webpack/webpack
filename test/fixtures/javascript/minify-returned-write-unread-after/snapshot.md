## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] *[69,70] num[71,72] ;[72,73] }[74,75] function[76,84] name[85,93] ([93,94] name[94,98] )[98,99] {[100,101] switch[103,109] ([110,111] name[111,115] .[115,116] name[116,119] )[119,120] {[121,122] case[125,129] num[130,131] :[131,132] return[136,142] ([143,144] name[144,148] =[149,150] name[151,155] ([155,156] name[156,160] .[160,161] name[161,164] )[164,165] )[165,166] ,[166,167] name[168,172] ;[172,173] default[176,183] :[183,184] return[188,194] string[195,197|196,196]="" ;[197,198] }[200,201] }[202,203] function[204,212] name[213,219] ([219,220] name[220,224] ,[224,225] name[226,231] )[231,232] {[233,234] if[236,238] ([239,240] name[240,244] .[244,245] name[245,246] )[246,247] return[248,254] ([255,256] name[256,261] =[262,263] name[264,268] ([268,269] num[269,270] )[270,271] )[271,272] ,[272,273] name[274,279] ;[279,280] return[282,288] name[289,293] ;[293,294] }[295,296] function[297,305] name[306,320] ([320,321] name[321,325] )[325,326] {[327,328] if[330,332] ([333,334] name[334,338] .[338,339] name[339,340] )[340,341] return[342,348] ([349,350] name[350,354] =[355,356] name[357,361] ([361,362] num[362,363] )[363,364] )[364,365] ,[365,366] name[367,371] ;[371,372] return[374,380] function[381,389] ([390,391] )[391,392] {[393,394] return[397,403] name[404,408] ;[408,409] }[411,412] ;[412,413] }[414,415] function[416,424] name[425,439] ([439,440] name[440,444] )[444,445] {[446,447] try[449,452] {[453,454] if[457,459] ([460,461] name[461,465] .[465,466] name[466,467] )[467,468] return[469,475] ([476,477] name[477,481] =[482,483] name[484,488] ([488,489] num[489,490] )[490,491] )[491,492] ,[492,493] name[494,498] ;[498,499] return[502,508] name[509,513] ;[513,514] }[516,517] finally[518,525] {[526,527] name[530,533] .[533,534] name[534,538] ([538,539] name[539,543] )[543,544] ;[544,545] }[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,571] ([571,572] {[572,573] name[574,577] :[577,578] num[579,580] }[581,582] )[582,583] ,[583,584] name[585,591] ([591,592] {[592,593] name[594,595] :[595,596] num[597,598] }[599,600] )[600,601] ,[601,602] typeof[603,609] name[610,624] ([624,625] {[625,626] name[627,628] :[628,629] num[630,631] }[632,633] )[633,634] ,[634,635] name[636,650] ([650,651] {[651,652] name[653,654] :[654,655] num[656,657] }[658,659] )[659,660] ,[660,661] name[662,665] .[665,666] name[666,670] ([670,671] )[671,672] )[672,673] ;[673,674] end=675
```

## parses: tree

```
Program[0,675] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,75]
    id: Identifier[23,27] name="make"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,75]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,73]
        argument: BinaryExpression[63,72] operator="*"
          left: Identifier[63,68] name="value"
          right: Literal[71,72] value=2 raw="2"
  body[2]: FunctionDeclaration[76,203]
    id: Identifier[85,93] name="describe"
    params: Identifier[94,98] name="node"
    body: BlockStatement[100,203]
      body: SwitchStatement[103,201]
        discriminant: MemberExpression[111,119]
          object: Identifier[111,115] name="node"
          property: Identifier[116,119] name="tag"
        cases[0]: SwitchCase[125,173]
          test: Literal[130,131] value=1 raw="1"
          consequent: ReturnStatement[136,173]
            argument: SequenceExpression[143,172]
              expressions[0]: AssignmentExpression[144,165] operator="="
                left: Identifier[144,148] name="node"
                right: CallExpression[151,165]
                  callee: Identifier[151,155] name="make"
                  arguments: MemberExpression[156,164]
                    object: Identifier[156,160] name="node"
                    property: Identifier[161,164] name="tag"
              expressions[1]: Identifier[168,172] name="node"
        cases[1]: SwitchCase[176,198]
          consequent: ReturnStatement[188,198]
            argument: Literal[195,197] raw="\"\""
  body[3]: FunctionDeclaration[204,296]
    id: Identifier[213,219] name="chosen"
    params[0]: Identifier[220,224] name="node"
    params[1]: Identifier[226,231] name="other"
    body: BlockStatement[233,296]
      body[0]: IfStatement[236,280]
        test: MemberExpression[240,246]
          object: Identifier[240,244] name="node"
          property: Identifier[245,246] name="x"
        consequent: ReturnStatement[248,280]
          argument: SequenceExpression[255,279]
            expressions[0]: AssignmentExpression[256,271] operator="="
              left: Identifier[256,261] name="other"
              right: CallExpression[264,271]
                callee: Identifier[264,268] name="make"
                arguments: Literal[269,270] value=1 raw="1"
            expressions[1]: Identifier[274,279] name="other"
      body[1]: ReturnStatement[282,294]
        argument: Identifier[289,293] name="node"
  body[4]: FunctionDeclaration[297,415]
    id: Identifier[306,320] name="keptForClosure"
    params: Identifier[321,325] name="node"
    body: BlockStatement[327,415]
      body[0]: IfStatement[330,372]
        test: MemberExpression[334,340]
          object: Identifier[334,338] name="node"
          property: Identifier[339,340] name="x"
        consequent: ReturnStatement[342,372]
          argument: SequenceExpression[349,371]
            expressions[0]: AssignmentExpression[350,364] operator="="
              left: Identifier[350,354] name="node"
              right: CallExpression[357,364]
                callee: Identifier[357,361] name="make"
                arguments: Literal[362,363] value=1 raw="1"
            expressions[1]: Identifier[367,371] name="node"
      body[1]: ReturnStatement[374,413]
        argument: FunctionExpression[381,412]
          body: BlockStatement[393,412]
            body: ReturnStatement[397,409]
              argument: Identifier[404,408] name="node"
  body[5]: FunctionDeclaration[416,550]
    id: Identifier[425,439] name="keptForFinally"
    params: Identifier[440,444] name="node"
    body: BlockStatement[446,550]
      body: TryStatement[449,548]
        block: BlockStatement[453,517]
          body[0]: IfStatement[457,499]
            test: MemberExpression[461,467]
              object: Identifier[461,465] name="node"
              property: Identifier[466,467] name="x"
            consequent: ReturnStatement[469,499]
              argument: SequenceExpression[476,498]
                expressions[0]: AssignmentExpression[477,491] operator="="
                  left: Identifier[477,481] name="node"
                  right: CallExpression[484,491]
                    callee: Identifier[484,488] name="make"
                    arguments: Literal[489,490] value=1 raw="1"
                expressions[1]: Identifier[494,498] name="node"
          body[1]: ReturnStatement[502,514]
            argument: Identifier[509,513] name="node"
        finalizer: BlockStatement[526,548]
          body: ExpressionStatement[530,545]
            expression: CallExpression[530,544]
              callee: MemberExpression[530,538]
                object: Identifier[530,533] name="log"
                property: Identifier[534,538] name="push"
              arguments: Identifier[539,543] name="node"
  body[6]: ExpressionStatement[551,674]
    expression: CallExpression[551,673]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments[0]: CallExpression[563,583]
        callee: Identifier[563,571] name="describe"
        arguments: ObjectExpression[572,582]
          properties: Property[574,580] kind="init"
            key: Identifier[574,577] name="tag"
            value: Literal[579,580] value=1 raw="1"
      arguments[1]: CallExpression[585,601]
        callee: Identifier[585,591] name="chosen"
        arguments: ObjectExpression[592,600]
          properties: Property[594,598] kind="init"
            key: Identifier[594,595] name="x"
            value: Literal[597,598] value=1 raw="1"
      arguments[2]: UnaryExpression[603,634] prefix operator="typeof"
        argument: CallExpression[610,634]
          callee: Identifier[610,624] name="keptForClosure"
          arguments: ObjectExpression[625,633]
            properties: Property[627,631] kind="init"
              key: Identifier[627,628] name="x"
              value: Literal[630,631] value=1 raw="1"
      arguments[3]: CallExpression[636,660]
        callee: Identifier[636,650] name="keptForFinally"
        arguments: ObjectExpression[651,659]
          properties: Property[653,657] kind="init"
            key: Identifier[653,654] name="x"
            value: Literal[656,657] value=1 raw="1"
      arguments[4]: CallExpression[662,672]
        callee: MemberExpression[662,670]
          object: Identifier[662,665] name="log"
          property: Identifier[666,670] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push(value);
  return value * 2;
}
function describe(node) {
  switch (node.tag) {
    case 1:
      return node = make(node.tag), node;
    default:
      return "";
  }
}
function chosen(node, other) {
  if (node.x) return other = make(1), other;
  return node;
}
function keptForClosure(node) {
  if (node.x) return node = make(1), node;
  return function () {
    return node;
  };
}
function keptForFinally(node) {
  try {
    if (node.x) return node = make(1), node;
    return node;
  } finally {
    log.push(node);
  }
}
console.log(
  describe({ tag: 1 }),
  chosen({ x: 1 }),
  typeof keptForClosure({ x: 1 }),
  keptForFinally({ x: 1 }),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push(value);return value*2}function describe(node){switch(node.tag){case 1:return node=make(node.tag),node;default:return""}}function chosen(node,other){if(node.x)return other=make(1),other;return node}function keptForClosure(node){if(node.x)return node=make(1),node;return function(){return node}}function keptForFinally(node){try{if(node.x)return node=make(1),node;return node}finally{log.push(node)}}console.log(describe({tag:1}),chosen({x:1}),typeof keptForClosure({x:1}),keptForFinally({x:1}),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(value){return log.push(value),value*2}function describe(node){return node.tag===1?make(node.tag):""}function chosen(node,other){return node.x?make(1):node}function keptForClosure(node){return node.x?node=make(1):function(){return node}}function keptForFinally(node){try{return node.x?node=make(1):node}finally{log.push(node)}}console.log(describe({tag:1}),chosen({x:1}),typeof keptForClosure({x:1}),keptForFinally({x:1}),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function make(value){return log.push(value),value*2}function describe(node){return node.tag===1?make(node.tag):``}function chosen(node,other){return node.x?make(1):node}function keptForClosure(node){return node.x?node=make(1):function(){return node}}function keptForFinally(node){try{return node.x?node=make(1):node}finally{log.push(node)}}console.log(describe({tag:1}),chosen({x:1}),typeof keptForClosure({x:1}),keptForFinally({x:1}),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(value) {
	log.push(value);
	return value * 2;
}
function describe(node) {
	switch (node.tag) {
		case 1:
			return (node = make(node.tag)), node;
		default:
			return "";
	}
}
function chosen(node, other) {
	if (node.x) return (other = make(1)), other;
	return node;
}
function keptForClosure(node) {
	if (node.x) return (node = make(1)), node;
	return function () {
		return node;
	};
}
function keptForFinally(node) {
	try {
		if (node.x) return (node = make(1)), node;
		return node;
	} finally {
		log.push(node);
	}
}
console.log(describe({ tag: 1 }), chosen({ x: 1 }), typeof keptForClosure({ x: 1 }), keptForFinally({ x: 1 }), log.join());

```
