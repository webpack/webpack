## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] num[29,30] ;[30,31] comment[32,79|34,79|32,34]// const[80,85] name[86,90] =[91,92] ([93,94] name[94,99] )[99,100] =>[101,103] {[104,105] var[107,110] name[111,116] ;[116,117] if[119,121] ([122,123] num[123,124] )[124,125] {[126,127] try[130,133] {[134,135] name[139,144] =[145,146] name[147,152] ;[152,153] num[157,158] ;[158,159] }[162,163] catch[164,169] ([170,171] name[171,176] )[176,177] {[178,179] }[179,180] var[183,186] name[187,192] =[193,194] num[195,196] ;[196,197] }[199,200] return[202,208] typeof[209,215] name[216,221] ;[221,222] }[223,224] ;[224,225] comment[226,278|228,278|226,228]// function[279,287] name[288,294] ([294,295] name[295,300] )[300,301] {[302,303] var[305,308] name[309,314] ;[314,315] ([317,318] function[318,326] ([327,328] name[328,337] )[337,338] {[339,340] return[343,349] ([350,351] name[351,360] =[361,362] name[363,368] )[368,369] ;[369,370] }[372,373] )[373,374] ([374,375] name[375,380] )[380,381] ;[381,382] ([384,385] function[385,393] ([394,395] name[395,404] )[404,405] {[406,407] name[410,419] ++/--[419,421] ;[421,422] }[424,425] )[425,426] ([426,427] name[427,432] )[432,433] ;[433,434] return[436,442] typeof[443,449] name[450,455] ;[455,456] }[457,458] comment[459,498|461,498|459,461]// function[499,507] name[508,514] ([514,515] )[515,516] {[517,518] try[520,523] {[524,525] ([528,529] ([529,530] )[530,531] =>[532,534] {[535,536] var[540,543] name[544,549] ;[549,550] throw[554,559] string[560,568|561,567]="thrown" ;[568,569] return[573,579] ([580,581] name[581,586] _=[587,589] name[590,594] )[594,595] ;[595,596] }[599,600] )[600,601] ([601,602] )[602,603] ;[603,604] }[606,607] catch[608,613] ([614,615] name[615,620] )[620,621] {[622,623] name[626,629] .[629,630] name[630,634] ([634,635] name[635,640] )[640,641] ;[641,642] }[644,645] }[646,647] comment[648,705|650,705|648,650]// const[706,711] name[712,719] =[720,721] ([722,723] )[723,724] =>[725,727] [[728,729] ([731,732] ([732,733] name[733,742] )[742,743] =>[744,746] {[747,748] if[751,753] ([754,755] num[755,756] )[756,757] [[758,759] name[759,768] ][768,769] =[770,771] name[772,776] ;[776,777] return[780,786] typeof[787,793] name[794,803] ;[803,804] }[806,807] )[807,808] ([808,809] )[809,810] ,[810,811] ([813,814] ([814,815] name[815,824] )[824,825] =>[826,828] {[829,830] if[833,835] ([836,837] num[837,838] )[838,839] for[840,843] ([844,845] name[845,854] name[855,857] name[858,862] )[862,863] ;[863,864] return[867,873] name[874,883] ;[883,884] }[886,887] )[887,888] ([888,889] num[889,890] )[890,891] ][892,893] ;[893,894] name[895,901] ([901,902] )[902,903] ;[903,904] name[905,912] .[912,913] name[913,916] ([916,917] name[917,921] ([921,922] num[922,923] )[923,924] ,[924,925] name[926,932] ([932,933] num[933,934] )[934,935] ,[935,936] name[937,944] ([944,945] )[945,946] .[946,947] name[947,951] ([951,952] )[952,953] ,[953,954] name[955,958] .[958,959] name[959,963] ([963,964] )[964,965] )[965,966] ;[966,967] end=968
```

## parses: tree

```
Program[0,968] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,31] kind="const"
    declarations: VariableDeclarator[22,30]
      id: Identifier[22,26] name="step"
      init: Literal[29,30] value=2 raw="2"
  body[2]: VariableDeclaration[80,225] kind="const"
    declarations: VariableDeclarator[86,224]
      id: Identifier[86,90] name="dead"
      init: ArrowFunctionExpression[93,224]
        params: Identifier[94,99] name="value"
        body: BlockStatement[104,224]
          body[0]: VariableDeclaration[107,117] kind="var"
            declarations: VariableDeclarator[111,116]
              id: Identifier[111,116] name="local"
          body[1]: IfStatement[119,200]
            test: Literal[123,124] value=0 raw="0"
            consequent: BlockStatement[126,200]
              body[0]: TryStatement[130,180]
                block: BlockStatement[134,163]
                  body[0]: ExpressionStatement[139,153]
                    expression: AssignmentExpression[139,152] operator="="
                      left: Identifier[139,144] name="local"
                      right: Identifier[147,152] name="value"
                  body[1]: ExpressionStatement[157,159]
                    expression: Literal[157,158] value=1 raw="1"
                handler: CatchClause[164,180]
                  param: Identifier[171,176] name="error"
                  body: BlockStatement[178,180]
              body[1]: VariableDeclaration[183,197] kind="var"
                declarations: VariableDeclarator[187,196]
                  id: Identifier[187,192] name="other"
                  init: Literal[195,196] value=1 raw="1"
          body[2]: ReturnStatement[202,222]
            argument: UnaryExpression[209,221] prefix operator="typeof"
              argument: Identifier[216,221] name="local"
  body[3]: FunctionDeclaration[279,458]
    id: Identifier[288,294] name="passed"
    params: Identifier[295,300] name="value"
    body: BlockStatement[302,458]
      body[0]: VariableDeclaration[305,315] kind="var"
        declarations: VariableDeclarator[309,314]
          id: Identifier[309,314] name="local"
      body[1]: ExpressionStatement[317,382]
        expression: CallExpression[317,381]
          callee: FunctionExpression[318,373]
            params: Identifier[328,337] name="parameter"
            body: BlockStatement[339,373]
              body: ReturnStatement[343,370]
                argument: AssignmentExpression[351,368] operator="="
                  left: Identifier[351,360] name="parameter"
                  right: Identifier[363,368] name="value"
          arguments: Identifier[375,380] name="local"
      body[2]: ExpressionStatement[384,434]
        expression: CallExpression[384,433]
          callee: FunctionExpression[385,425]
            params: Identifier[395,404] name="parameter"
            body: BlockStatement[406,425]
              body: ExpressionStatement[410,422]
                expression: UpdateExpression[410,421] operator="++"
                  argument: Identifier[410,419] name="parameter"
          arguments: Identifier[427,432] name="local"
      body[3]: ReturnStatement[436,456]
        argument: UnaryExpression[443,455] prefix operator="typeof"
          argument: Identifier[450,455] name="local"
  body[4]: FunctionDeclaration[499,647]
    id: Identifier[508,514] name="thrown"
    body: BlockStatement[517,647]
      body: TryStatement[520,645]
        block: BlockStatement[524,607]
          body: ExpressionStatement[528,604]
            expression: CallExpression[528,603]
              callee: ArrowFunctionExpression[529,600]
                body: BlockStatement[535,600]
                  body[0]: VariableDeclaration[540,550] kind="var"
                    declarations: VariableDeclarator[544,549]
                      id: Identifier[544,549] name="local"
                  body[1]: ThrowStatement[554,569]
                    argument: Literal[560,568] value="thrown" raw="\"thrown\""
                  body[2]: ReturnStatement[573,596]
                    argument: AssignmentExpression[581,594] operator="-="
                      left: Identifier[581,586] name="local"
                      right: Identifier[590,594] name="step"
        handler: CatchClause[608,645]
          param: Identifier[615,620] name="error"
          body: BlockStatement[622,645]
            body: ExpressionStatement[626,642]
              expression: CallExpression[626,641]
                callee: MemberExpression[626,634]
                  object: Identifier[626,629] name="log"
                  property: Identifier[630,634] name="push"
                arguments: Identifier[635,640] name="error"
  body[5]: VariableDeclaration[706,894] kind="const"
    declarations: VariableDeclarator[712,893]
      id: Identifier[712,719] name="reduced"
      init: ArrowFunctionExpression[722,893] expression
        body: ArrayExpression[728,893]
          elements[0]: CallExpression[731,810]
            callee: ArrowFunctionExpression[732,807]
              params: Identifier[733,742] name="parameter"
              body: BlockStatement[747,807]
                body[0]: IfStatement[751,777]
                  test: Literal[755,756] value=0 raw="0"
                  consequent: ExpressionStatement[758,777]
                    expression: AssignmentExpression[758,776] operator="="
                      left: ArrayPattern[758,769]
                        elements: Identifier[759,768] name="parameter"
                      right: Identifier[772,776] name="step"
                body[1]: ReturnStatement[780,804]
                  argument: UnaryExpression[787,803] prefix operator="typeof"
                    argument: Identifier[794,803] name="parameter"
          elements[1]: CallExpression[813,891]
            callee: ArrowFunctionExpression[814,887]
              params: Identifier[815,824] name="parameter"
              body: BlockStatement[829,887]
                body[0]: IfStatement[833,864]
                  test: Literal[837,838] value=0 raw="0"
                  consequent: ForOfStatement[840,864]
                    left: Identifier[845,854] name="parameter"
                    right: Identifier[858,862] name="step"
                    body: EmptyStatement[863,864]
                body[1]: ReturnStatement[867,884]
                  argument: Identifier[874,883] name="parameter"
            arguments: Literal[889,890] value=5 raw="5"
  body[6]: ExpressionStatement[895,904]
    expression: CallExpression[895,903]
      callee: Identifier[895,901] name="thrown"
  body[7]: ExpressionStatement[905,967]
    expression: CallExpression[905,966]
      callee: MemberExpression[905,916]
        object: Identifier[905,912] name="console"
        property: Identifier[913,916] name="log"
      arguments[0]: CallExpression[917,924]
        callee: Identifier[917,921] name="dead"
        arguments: Literal[922,923] value=1 raw="1"
      arguments[1]: CallExpression[926,935]
        callee: Identifier[926,932] name="passed"
        arguments: Literal[933,934] value=1 raw="1"
      arguments[2]: CallExpression[937,953]
        callee: MemberExpression[937,951]
          object: CallExpression[937,946]
            callee: Identifier[937,944] name="reduced"
          property: Identifier[947,951] name="join"
      arguments[3]: CallExpression[955,965]
        callee: MemberExpression[955,963]
          object: Identifier[955,958] name="log"
          property: Identifier[959,963] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const step = 2;
const dead = (value) => {
  var local;
  if (0) {
    try {
      local = value;
      1;
    } catch (error) {}
    var other = 1;
  }
  return typeof local;
};
function passed(value) {
  var local;
  (
    function (parameter) {
      return parameter = value;
    }
  )(local);
  (
    function (parameter) {
      parameter++;
    }
  )(local);
  return typeof local;
}
function thrown() {
  try {
    (
      () => {
        var local;
        throw "thrown";
        return local -= step;
      }
    )();
  } catch (error) {
    log.push(error);
  }
}
const reduced = () => [
  (
    (parameter) => {
      if (0) [parameter] = step;
      return typeof parameter;
    }
  )(),
  (
    (parameter) => {
      if (0) for (parameter of step) ;
      return parameter;
    }
  )(5)
];
thrown();
console.log(dead(1), passed(1), reduced().join(), log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const step=2;const dead=value=>{var local;if(0){try{local=value;1}catch(error){}var other=1}return typeof local};function passed(value){var local;(function(parameter){return parameter=value})(local);(function(parameter){parameter++})(local);return typeof local}function thrown(){try{(()=>{var local;throw"thrown";return local-=step})()}catch(error){log.push(error)}}const reduced=()=>[(parameter=>{if(0)[parameter]=step;return typeof parameter})(),(parameter=>{if(0)for(parameter of step);return parameter})(5)];thrown();console.log(dead(1),passed(1),reduced().join(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],step=2,dead=value=>{if(0)try{local=value}catch(error){}return"undefined"};function passed(value){var parameter1,parameter2,local;parameter2=local,parameter2++;return"undefined"}function thrown(){try{throw"thrown"}catch(error){log.push(error)}}const reduced=()=>["undefined",5];thrown(),console.log(dead(1),passed(1),reduced().join(),log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const step = 2;
// Dead code setting a local nothing else sets.
const dead = (value) => {
	var local;
	if (0) {
		try {
			local = value;
			1;
		} catch (error) {}
		var other = 1;
	}
	return typeof local;
};
// A local passed for a parameter its function sets.
function passed(value) {
	var local;
	(function (parameter) {
		return (parameter = value);
	})(local);
	(function (parameter) {
		parameter++;
	})(local);
	return typeof local;
}
// What a `return` past a `throw` sets.
function thrown() {
	try {
		(() => {
			var local;
			throw "thrown";
			return (local -= step);
		})();
	} catch (error) {
		log.push(error);
	}
}
// A parameter passed nothing, and one passed a constant.
const reduced = () => [
	((parameter) => {
		if (0) [parameter] = step;
		return typeof parameter;
	})(),
	((parameter) => {
		if (0) for (parameter of step);
		return parameter;
	})(5)
];
thrown();
console.log(dead(1), passed(1), reduced().join(), log.join());

```
