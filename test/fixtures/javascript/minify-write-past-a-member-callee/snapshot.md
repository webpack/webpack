## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,22] =[23,24] {[25,26] name[28,31] name[32,36] ([36,37] )[37,38] {[39,40] name[43,46] .[46,47] name[47,51] ([51,52] string[52,60|53,59]="getter" )[60,61] ;[61,62] return[65,71] function[72,80] ([81,82] name[82,87] )[87,88] {[89,90] name[94,97] .[97,98] name[98,102] ([102,103] name[103,108] )[108,109] ;[109,110] }[113,114] ;[114,115] }[117,118] }[119,120] ;[120,121] comment[122,190|124,190|122,124]// function[191,199] name[200,206] ([206,207] name[207,210] )[210,211] {[212,213] var[215,218] name[219,220] ;[220,221] try[223,226] {[227,228] name[231,234] ([234,235] )[235,236] ;[236,237] }[239,240] catch[241,246] ([247,248] name[248,253] )[253,254] {[255,256] name[259,260] =[261,262] name[263,268] ;[268,269] name[272,276] .[276,277] name[277,281] ([281,282] name[282,283] )[283,284] ;[284,285] }[287,288] }[289,290] name[291,297] ([297,298] function[298,306] ([307,308] )[308,309] {[310,311] throw[313,318] string[319,325|320,324]="boom" ;[325,326] }[327,328] )[328,329] ;[329,330] comment[331,389|333,389|331,333]// function[390,398] name[399,405] ([405,406] name[406,409] )[409,410] {[411,412] var[414,417] name[418,419] ;[419,420] try[422,425] {[426,427] name[430,433] ([433,434] )[434,435] ;[435,436] }[438,439] catch[440,445] ([446,447] name[447,452] )[452,453] {[454,455] name[458,459] =[460,461] name[462,467] ;[467,468] name[471,475] .[475,476] name[476,480] ([480,481] name[481,482] )[482,483] ;[483,484] }[486,487] return[489,495] function[496,504] ([505,506] )[506,507] {[508,509] return[512,518] name[519,520] ;[520,521] }[523,524] ;[524,525] }[526,527] name[528,535] .[535,536] name[536,539] ([539,540] name[540,546] ([546,547] function[547,555] ([556,557] )[557,558] {[559,560] throw[562,567] string[568,574|569,573]="late" ;[574,575] }[576,577] )[577,578] ([578,579] )[579,580] ,[580,581] name[582,585] .[585,586] name[586,590] ([590,591] )[591,592] )[592,593] ;[593,594] end=595
```

## parses: tree

```
Program[0,595] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,121] kind="var"
    declarations: VariableDeclarator[18,120]
      id: Identifier[18,22] name="sink"
      init: ObjectExpression[25,120]
        properties: Property[28,118] kind="get"
          key: Identifier[32,36] name="push"
          value: FunctionExpression[36,118]
            body: BlockStatement[39,118]
              body[0]: ExpressionStatement[43,62]
                expression: CallExpression[43,61]
                  callee: MemberExpression[43,51]
                    object: Identifier[43,46] name="log"
                    property: Identifier[47,51] name="push"
                  arguments: Literal[52,60] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[65,115]
                argument: FunctionExpression[72,114]
                  params: Identifier[82,87] name="value"
                  body: BlockStatement[89,114]
                    body: ExpressionStatement[94,110]
                      expression: CallExpression[94,109]
                        callee: MemberExpression[94,102]
                          object: Identifier[94,97] name="log"
                          property: Identifier[98,102] name="push"
                        arguments: Identifier[103,108] name="value"
  body[2]: FunctionDeclaration[191,290]
    id: Identifier[200,206] name="caught"
    params: Identifier[207,210] name="run"
    body: BlockStatement[212,290]
      body[0]: VariableDeclaration[215,221] kind="var"
        declarations: VariableDeclarator[219,220]
          id: Identifier[219,220] name="e"
      body[1]: TryStatement[223,288]
        block: BlockStatement[227,240]
          body: ExpressionStatement[231,237]
            expression: CallExpression[231,236]
              callee: Identifier[231,234] name="run"
        handler: CatchClause[241,288]
          param: Identifier[248,253] name="error"
          body: BlockStatement[255,288]
            body[0]: ExpressionStatement[259,269]
              expression: AssignmentExpression[259,268] operator="="
                left: Identifier[259,260] name="e"
                right: Identifier[263,268] name="error"
            body[1]: ExpressionStatement[272,285]
              expression: CallExpression[272,284]
                callee: MemberExpression[272,281]
                  object: Identifier[272,276] name="sink"
                  property: Identifier[277,281] name="push"
                arguments: Identifier[282,283] name="e"
  body[3]: ExpressionStatement[291,330]
    expression: CallExpression[291,329]
      callee: Identifier[291,297] name="caught"
      arguments: FunctionExpression[298,328]
        body: BlockStatement[310,328]
          body: ThrowStatement[313,326]
            argument: Literal[319,325] value="boom" raw="\"boom\""
  body[4]: FunctionDeclaration[390,527]
    id: Identifier[399,405] name="closed"
    params: Identifier[406,409] name="run"
    body: BlockStatement[411,527]
      body[0]: VariableDeclaration[414,420] kind="var"
        declarations: VariableDeclarator[418,419]
          id: Identifier[418,419] name="e"
      body[1]: TryStatement[422,487]
        block: BlockStatement[426,439]
          body: ExpressionStatement[430,436]
            expression: CallExpression[430,435]
              callee: Identifier[430,433] name="run"
        handler: CatchClause[440,487]
          param: Identifier[447,452] name="error"
          body: BlockStatement[454,487]
            body[0]: ExpressionStatement[458,468]
              expression: AssignmentExpression[458,467] operator="="
                left: Identifier[458,459] name="e"
                right: Identifier[462,467] name="error"
            body[1]: ExpressionStatement[471,484]
              expression: CallExpression[471,483]
                callee: MemberExpression[471,480]
                  object: Identifier[471,475] name="sink"
                  property: Identifier[476,480] name="push"
                arguments: Identifier[481,482] name="e"
      body[2]: ReturnStatement[489,525]
        argument: FunctionExpression[496,524]
          body: BlockStatement[508,524]
            body: ReturnStatement[512,521]
              argument: Identifier[519,520] name="e"
  body[5]: ExpressionStatement[528,594]
    expression: CallExpression[528,593]
      callee: MemberExpression[528,539]
        object: Identifier[528,535] name="console"
        property: Identifier[536,539] name="log"
      arguments[0]: CallExpression[540,580]
        callee: CallExpression[540,578]
          callee: Identifier[540,546] name="closed"
          arguments: FunctionExpression[547,577]
            body: BlockStatement[559,577]
              body: ThrowStatement[562,575]
                argument: Literal[568,574] value="late" raw="\"late\""
      arguments[1]: CallExpression[582,592]
        callee: MemberExpression[582,590]
          object: Identifier[582,585] name="log"
          property: Identifier[586,590] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var sink =
  {
    get push() {
      log.push("getter");
      return function(value) {
        log.push(value);
      };
    }
  };
function caught(run) {
  var e;
  try {
    run();
  } catch (error) {
    e = error;
    sink.push(e);
  }
}
caught(
  function() {
    throw "boom";
  }
);
function closed(run) {
  var e;
  try {
    run();
  } catch (error) {
    e = error;
    sink.push(e);
  }
  return function() {
    return e;
  };
}
console.log(
  closed(
    function() {
      throw "late";
    }
  )(),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];var sink={get push(){log.push("getter");return function(value){log.push(value)}}};function caught(run){var e;try{run()}catch(error){e=error;sink.push(e)}}caught(function(){throw"boom"});function closed(run){var e;try{run()}catch(error){e=error;sink.push(e)}return function(){return e}}console.log(closed(function(){throw"late"})(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],sink={get push(){return log.push("getter"),function(value){log.push(value)}}};function caught(run){try{run()}catch(error){sink.push(error)}}caught(function(){throw"boom"});function closed(run){var e;try{run()}catch(error){e=error,sink.push(e)}return function(){return e}}console.log(closed(function(){throw"late"})(),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[],sink={get push(){return log.push(`getter`),function(value){log.push(value)}}};function caught(run){try{run()}catch(error){sink.push(error)}}caught(function(){throw`boom`});function closed(run){var e;try{run()}catch(error){e=error,sink.push(e)}return function(){return e}}console.log(closed(function(){throw`late`})(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var sink = {
	get push() {
		log.push("getter");
		return function (value) {
			log.push(value);
		};
	}
};
// The getter sees neither the caught value nor the local set to it.
function caught(run) {
	var e;
	try {
		run();
	} catch (error) {
		e = error;
		sink.push(e);
	}
}
caught(function () {
	throw "boom";
});
// A closure reading the name keeps its write where it is.
function closed(run) {
	var e;
	try {
		run();
	} catch (error) {
		e = error;
		sink.push(e);
	}
	return function () {
		return e;
	};
}
console.log(closed(function () {
	throw "late";
})(), log.join());

```
