## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[33,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="make" )[48,49] ;[49,50] return[52,58] {[59,60] name[61,62] :[62,63] ([64,65] )[65,66] =>[67,69] num[70,71] ,[71,72] name[73,74] :[74,75] ([76,77] )[77,78] =>[79,81] num[82,83] }[84,85] ;[85,86] }[87,88] function[89,97] name[98,106] ([106,107] name[107,112] )[112,113] {[114,115] var[117,120] name[121,125] ,[125,126] name[127,132] ;[132,133] return[135,141] ([142,143] name[143,147] =[148,149] name[150,155] ([155,156] )[156,157] )[157,158] ,[158,159] ([160,161] name[161,166] =[167,168] name[169,173] )[173,174] ,[174,175] name[176,181] .[181,182] name[182,183] ([183,184] )[184,185] +/-[186,187] name[188,193] .[193,194] name[194,195] ([195,196] )[196,197] ;[197,198] }[199,200] function[201,209] name[210,216] ([216,217] name[217,222] )[222,223] {[224,225] var[227,230] name[231,235] ;[235,236] try[238,241] {[242,243] throw[246,251] ([252,253] ([253,254] name[254,258] =[259,260] name[261,266] ([266,267] )[267,268] )[268,269] ,[269,270] name[271,275] .[275,276] name[276,277] ([277,278] )[278,279] )[279,280] ;[280,281] }[283,284] catch[285,290] ([291,292] name[292,297] )[297,298] {[299,300] return[303,309] name[310,315] ;[315,316] }[318,319] }[320,321] function[322,330] name[331,337] ([337,338] name[338,343] )[343,344] {[345,346] var[348,351] name[352,356] ;[356,357] if[359,361] ([362,363] ([363,364] ([364,365] name[365,369] =[370,371] name[372,377] ([377,378] )[378,379] )[379,380] ,[380,381] name[382,386] .[386,387] name[387,388] ([388,389] )[389,390] </>/<=/>=[391,392] num[393,394] )[394,395] )[395,396] name[397,400] .[400,401] name[401,405] ([405,406] string[406,414|407,413]="tested" )[414,415] ;[415,416] return[418,424] name[425,429] .[429,430] name[430,431] ([431,432] )[432,433] ;[433,434] }[435,436] name[437,444] .[444,445] name[445,448] ([448,449] name[449,457] ([457,458] name[458,462] )[462,463] ,[463,464] name[465,471] ([471,472] name[472,476] )[476,477] ,[477,478] name[479,485] ([485,486] name[486,490] )[490,491] ,[491,492] name[493,496] .[496,497] name[497,501] ([501,502] )[502,503] )[503,504] ;[504,505] end=506
```

## parses: tree

```
Program[0,506] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,88]
    id: Identifier[23,27] name="make"
    body: BlockStatement[30,88]
      body[0]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: MemberExpression[33,41]
            object: Identifier[33,36] name="log"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="make" raw="\"make\""
      body[1]: ReturnStatement[52,86]
        argument: ObjectExpression[59,85]
          properties[0]: Property[61,71] kind="init"
            key: Identifier[61,62] name="x"
            value: ArrowFunctionExpression[64,71] expression
              body: Literal[70,71] value=1 raw="1"
          properties[1]: Property[73,83] kind="init"
            key: Identifier[73,74] name="y"
            value: ArrowFunctionExpression[76,83] expression
              body: Literal[82,83] value=2 raw="2"
  body[2]: FunctionDeclaration[89,200]
    id: Identifier[98,106] name="returned"
    params: Identifier[107,112] name="build"
    body: BlockStatement[114,200]
      body[0]: VariableDeclaration[117,133] kind="var"
        declarations[0]: VariableDeclarator[121,125]
          id: Identifier[121,125] name="made"
        declarations[1]: VariableDeclarator[127,132]
          id: Identifier[127,132] name="alias"
      body[1]: ReturnStatement[135,198]
        argument: SequenceExpression[142,197]
          expressions[0]: AssignmentExpression[143,157] operator="="
            left: Identifier[143,147] name="made"
            right: CallExpression[150,157]
              callee: Identifier[150,155] name="build"
          expressions[1]: AssignmentExpression[161,173] operator="="
            left: Identifier[161,166] name="alias"
            right: Identifier[169,173] name="made"
          expressions[2]: BinaryExpression[176,197] operator="+"
            left: CallExpression[176,185]
              callee: MemberExpression[176,183]
                object: Identifier[176,181] name="alias"
                property: Identifier[182,183] name="x"
            right: CallExpression[188,197]
              callee: MemberExpression[188,195]
                object: Identifier[188,193] name="alias"
                property: Identifier[194,195] name="y"
  body[3]: FunctionDeclaration[201,321]
    id: Identifier[210,216] name="thrown"
    params: Identifier[217,222] name="build"
    body: BlockStatement[224,321]
      body[0]: VariableDeclaration[227,236] kind="var"
        declarations: VariableDeclarator[231,235]
          id: Identifier[231,235] name="made"
      body[1]: TryStatement[238,319]
        block: BlockStatement[242,284]
          body: ThrowStatement[246,281]
            argument: SequenceExpression[253,279]
              expressions[0]: AssignmentExpression[254,268] operator="="
                left: Identifier[254,258] name="made"
                right: CallExpression[261,268]
                  callee: Identifier[261,266] name="build"
              expressions[1]: CallExpression[271,279]
                callee: MemberExpression[271,277]
                  object: Identifier[271,275] name="made"
                  property: Identifier[276,277] name="x"
        handler: CatchClause[285,319]
          param: Identifier[292,297] name="error"
          body: BlockStatement[299,319]
            body: ReturnStatement[303,316]
              argument: Identifier[310,315] name="error"
  body[4]: FunctionDeclaration[322,436]
    id: Identifier[331,337] name="tested"
    params: Identifier[338,343] name="build"
    body: BlockStatement[345,436]
      body[0]: VariableDeclaration[348,357] kind="var"
        declarations: VariableDeclarator[352,356]
          id: Identifier[352,356] name="made"
      body[1]: IfStatement[359,416]
        test: SequenceExpression[364,394]
          expressions[0]: AssignmentExpression[365,379] operator="="
            left: Identifier[365,369] name="made"
            right: CallExpression[372,379]
              callee: Identifier[372,377] name="build"
          expressions[1]: BinaryExpression[382,394] operator=">"
            left: CallExpression[382,390]
              callee: MemberExpression[382,388]
                object: Identifier[382,386] name="made"
                property: Identifier[387,388] name="y"
            right: Literal[393,394] value=1 raw="1"
        consequent: ExpressionStatement[397,416]
          expression: CallExpression[397,415]
            callee: MemberExpression[397,405]
              object: Identifier[397,400] name="log"
              property: Identifier[401,405] name="push"
            arguments: Literal[406,414] value="tested" raw="\"tested\""
      body[2]: ReturnStatement[418,434]
        argument: CallExpression[425,433]
          callee: MemberExpression[425,431]
            object: Identifier[425,429] name="made"
            property: Identifier[430,431] name="x"
  body[5]: ExpressionStatement[437,505]
    expression: CallExpression[437,504]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments[0]: CallExpression[449,463]
        callee: Identifier[449,457] name="returned"
        arguments: Identifier[458,462] name="make"
      arguments[1]: CallExpression[465,477]
        callee: Identifier[465,471] name="thrown"
        arguments: Identifier[472,476] name="make"
      arguments[2]: CallExpression[479,491]
        callee: Identifier[479,485] name="tested"
        arguments: Identifier[486,490] name="make"
      arguments[3]: CallExpression[493,503]
        callee: MemberExpression[493,501]
          object: Identifier[493,496] name="log"
          property: Identifier[497,501] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make() {
  log.push("make");
  return { x: () => 1, y: () => 2 };
}
function returned(build) {
  var made, alias;
  return made = build(), alias = made, alias.x() + alias.y();
}
function thrown(build) {
  var made;
  try {
    throw made = build(), made.x();
  } catch (error) {
    return error;
  }
}
function tested(build) {
  var made;
  if (made = build(), made.y() > 1) log.push("tested");
  return made.x();
}
console.log(returned(make), thrown(make), tested(make), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(){log.push("make");return{x:()=>1,y:()=>2}}function returned(build){var made,alias;return made=build(),alias=made,alias.x()+alias.y()}function thrown(build){var made;try{throw made=build(),made.x()}catch(error){return error}}function tested(build){var made;if(made=build(),made.y()>1)log.push("tested");return made.x()}console.log(returned(make),thrown(make),tested(make),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(){log.push("make");return{x:()=>1,y:()=>2}}function returned(build){var alias=build();return alias.x()+alias.y()}function thrown(build){try{throw build().x()}catch(error){return error}}function tested(build){var made;return(made=build()).y()>1&&log.push("tested"),made.x()}console.log(returned(make),thrown(make),tested(make),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function make(){log.push(`make`);return{x:()=>1,y:()=>2}}function returned(build){var alias=build();return alias.x()+alias.y()}function thrown(build){try{throw build().x()}catch(error){return error}}function tested(build){var made;return(made=build()).y()>1&&log.push(`tested`),made.x()}console.log(returned(make),thrown(make),tested(make),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function make() {
	log.push("make");
	return { x: () => 1, y: () => 2 };
}
function returned(build) {
	var made, alias;
	return (made = build()), (alias = made), alias.x() + alias.y();
}
function thrown(build) {
	var made;
	try {
		throw ((made = build()), made.x());
	} catch (error) {
		return error;
	}
}
function tested(build) {
	var made;
	if (((made = build()), made.y() > 1)) log.push("tested");
	return made.x();
}
console.log(returned(make), thrown(make), tested(make), log.join());

```
