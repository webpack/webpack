## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,140|79,140|77,79]// var[141,144] name[145,148] =[149,150] [[151,152] ][152,153] ;[153,154] var[155,158] name[159,163] =[164,165] [[166,167] num[167,168] ][168,169] ;[169,170] ([171,172] function[172,180] ([181,182] )[182,183] {[184,185] try[187,190] {[191,192] }[194,195] catch[196,201] ([202,203] name[203,208] )[208,209] {[210,211] var[214,217] name[218,223] ;[223,224] }[226,227] switch[229,235] ([236,237] num[237,238] )[238,239] {[240,241] case[244,248] ([249,250] name[250,255] =[256,257] name[258,262] [[262,263] num[263,264] ][264,265] )[265,266] :[266,267] }[269,270] }[271,272] )[272,273] ([273,274] )[274,275] ;[275,276] function[277,285] name[286,293] ([293,294] )[294,295] {[296,297] var[299,302] name[303,307] ;[307,308] name[310,314] =[315,316] name[317,320] .[320,321] name[321,325] ([325,326] string[326,334|327,333]="effect" )[334,335] ,[335,336] name[337,340] .[340,341] name[341,345] ([345,346] string[346,353|347,352]="after" )[353,354] ;[354,355] }[356,357] function[358,366] name[367,375] ([375,376] )[376,377] {[378,379] var[381,384] name[385,390] =[391,392] num[393,394] ;[394,395] name[397,402] _=[403,405] num[406,407] ;[407,408] return[410,416] string[417,427|418,426]="compound" ;[427,428] }[429,430] function[431,439] name[440,448] ([448,449] name[449,454] )[454,455] {[456,457] const[459,464] name[465,470] =[471,472] ([473,474] )[474,475] =>[476,478] {[479,480] name[483,487] =[488,489] name[490,495] ;[495,496] }[498,499] ;[499,500] try[502,505] {[506,507] name[510,515] ([515,516] )[516,517] ;[517,518] }[520,521] catch[522,527] ([528,529] name[529,534] )[534,535] {[536,537] name[540,543] .[543,544] name[544,548] ([548,549] name[549,554] .[554,555] name[555,559] )[559,560] ;[560,561] }[563,564] name[566,569] name[570,574] ;[574,575] name[577,582] ([582,583] )[583,584] ;[584,585] }[586,587] name[588,595] ([595,596] )[596,597] ;[597,598] name[599,607] ([607,608] num[608,609] )[609,610] ;[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,627] .[627,628] name[628,632] ([632,633] )[633,634] ,[634,635] name[636,644] ([644,645] )[645,646] )[646,647] ;[647,648] function[649,657] name[658,664] ([664,665] )[665,666] {[667,668] name[670,673] .[673,674] name[674,678] ([678,679] string[679,686|680,685]="first" )[686,687] ;[687,688] var[690,693] name[694,702] =[703,704] name[705,708] .[708,709] name[709,713] ([713,714] string[714,724|715,723]="declared" )[724,725] ;[725,726] name[728,731] .[731,732] name[732,736] ([736,737] string[737,743|738,742]="last" )[743,744] ;[744,745] }[746,747] function[748,756] name[757,762] ([762,763] name[763,767] )[767,768] {[769,770] switch[772,778] ([779,780] name[780,784] )[784,785] {[786,787] case[790,794] num[795,796] :[796,797] name[801,804] name[805,809] =[810,811] [[812,813] ][813,814] ;[814,815] return[819,825] string[826,832|827,831]="zero" ;[832,833] default[836,843] :[843,844] return[848,854] string[855,862|856,861]="other" ;[862,863] }[865,866] }[867,868] name[869,875] ([875,876] )[876,877] ;[877,878] name[879,886] .[886,887] name[887,890] ([890,891] name[891,894] .[894,895] name[895,899] ([899,900] )[900,901] ,[901,902] name[903,908] ([908,909] num[909,910] )[910,911] ,[911,912] name[913,918] ([918,919] num[919,920] )[920,921] )[921,922] ;[922,923] end=924
```

## parses: tree

```
Program[0,924] sourceType="module"
  body[0]: VariableDeclaration[141,154] kind="var"
    declarations: VariableDeclarator[145,153]
      id: Identifier[145,148] name="log"
      init: ArrayExpression[151,153]
  body[1]: VariableDeclaration[155,170] kind="var"
    declarations: VariableDeclarator[159,169]
      id: Identifier[159,163] name="list"
      init: ArrayExpression[166,169]
        elements: Literal[167,168] value=1 raw="1"
  body[2]: ExpressionStatement[171,276]
    expression: CallExpression[171,275]
      callee: FunctionExpression[172,272]
        body: BlockStatement[184,272]
          body[0]: TryStatement[187,227]
            block: BlockStatement[191,195]
            handler: CatchClause[196,227]
              param: Identifier[203,208] name="error"
              body: BlockStatement[210,227]
                body: VariableDeclaration[214,224] kind="var"
                  declarations: VariableDeclarator[218,223]
                    id: Identifier[218,223] name="value"
          body[1]: SwitchStatement[229,270]
            discriminant: Literal[237,238] value=0 raw="0"
            cases: SwitchCase[244,267]
              test: AssignmentExpression[250,265] operator="="
                left: Identifier[250,255] name="value"
                right: MemberExpression[258,265] computed
                  object: Identifier[258,262] name="list"
                  property: Literal[263,264] value=0 raw="0"
  body[3]: FunctionDeclaration[277,357]
    id: Identifier[286,293] name="effects"
    body: BlockStatement[296,357]
      body[0]: VariableDeclaration[299,308] kind="var"
        declarations: VariableDeclarator[303,307]
          id: Identifier[303,307] name="kept"
      body[1]: ExpressionStatement[310,355]
        expression: SequenceExpression[310,354]
          expressions[0]: AssignmentExpression[310,335] operator="="
            left: Identifier[310,314] name="kept"
            right: CallExpression[317,335]
              callee: MemberExpression[317,325]
                object: Identifier[317,320] name="log"
                property: Identifier[321,325] name="push"
              arguments: Literal[326,334] value="effect" raw="\"effect\""
          expressions[1]: CallExpression[337,354]
            callee: MemberExpression[337,345]
              object: Identifier[337,340] name="log"
              property: Identifier[341,345] name="push"
            arguments: Literal[346,353] value="after" raw="\"after\""
  body[4]: FunctionDeclaration[358,430]
    id: Identifier[367,375] name="compound"
    body: BlockStatement[378,430]
      body[0]: VariableDeclaration[381,395] kind="var"
        declarations: VariableDeclarator[385,394]
          id: Identifier[385,390] name="added"
          init: Literal[393,394] value=1 raw="1"
      body[1]: ExpressionStatement[397,408]
        expression: AssignmentExpression[397,407] operator="+="
          left: Identifier[397,402] name="added"
          right: Literal[406,407] value=1 raw="1"
      body[2]: ReturnStatement[410,428]
        argument: Literal[417,427] value="compound" raw="\"compound\""
  body[5]: FunctionDeclaration[431,587]
    id: Identifier[440,448] name="deadZone"
    params: Identifier[449,454] name="given"
    body: BlockStatement[456,587]
      body[0]: VariableDeclaration[459,500] kind="const"
        declarations: VariableDeclarator[465,499]
          id: Identifier[465,470] name="write"
          init: ArrowFunctionExpression[473,499]
            body: BlockStatement[479,499]
              body: ExpressionStatement[483,496]
                expression: AssignmentExpression[483,495] operator="="
                  left: Identifier[483,487] name="late"
                  right: Identifier[490,495] name="given"
      body[1]: TryStatement[502,564]
        block: BlockStatement[506,521]
          body: ExpressionStatement[510,518]
            expression: CallExpression[510,517]
              callee: Identifier[510,515] name="write"
        handler: CatchClause[522,564]
          param: Identifier[529,534] name="error"
          body: BlockStatement[536,564]
            body: ExpressionStatement[540,561]
              expression: CallExpression[540,560]
                callee: MemberExpression[540,548]
                  object: Identifier[540,543] name="log"
                  property: Identifier[544,548] name="push"
                arguments: MemberExpression[549,559]
                  object: Identifier[549,554] name="error"
                  property: Identifier[555,559] name="name"
      body[2]: VariableDeclaration[566,575] kind="let"
        declarations: VariableDeclarator[570,574]
          id: Identifier[570,574] name="late"
      body[3]: ExpressionStatement[577,585]
        expression: CallExpression[577,584]
          callee: Identifier[577,582] name="write"
  body[6]: ExpressionStatement[588,598]
    expression: CallExpression[588,597]
      callee: Identifier[588,595] name="effects"
  body[7]: ExpressionStatement[599,611]
    expression: CallExpression[599,610]
      callee: Identifier[599,607] name="deadZone"
      arguments: Literal[608,609] value=1 raw="1"
  body[8]: ExpressionStatement[612,648]
    expression: CallExpression[612,647]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments[0]: CallExpression[624,634]
        callee: MemberExpression[624,632]
          object: Identifier[624,627] name="log"
          property: Identifier[628,632] name="join"
      arguments[1]: CallExpression[636,646]
        callee: Identifier[636,644] name="compound"
  body[9]: FunctionDeclaration[649,747]
    id: Identifier[658,664] name="joined"
    body: BlockStatement[667,747]
      body[0]: ExpressionStatement[670,688]
        expression: CallExpression[670,687]
          callee: MemberExpression[670,678]
            object: Identifier[670,673] name="log"
            property: Identifier[674,678] name="push"
          arguments: Literal[679,686] value="first" raw="\"first\""
      body[1]: VariableDeclaration[690,726] kind="var"
        declarations: VariableDeclarator[694,725]
          id: Identifier[694,702] name="declared"
          init: CallExpression[705,725]
            callee: MemberExpression[705,713]
              object: Identifier[705,708] name="log"
              property: Identifier[709,713] name="push"
            arguments: Literal[714,724] value="declared" raw="\"declared\""
      body[2]: ExpressionStatement[728,745]
        expression: CallExpression[728,744]
          callee: MemberExpression[728,736]
            object: Identifier[728,731] name="log"
            property: Identifier[732,736] name="push"
          arguments: Literal[737,743] value="last" raw="\"last\""
  body[10]: FunctionDeclaration[748,868]
    id: Identifier[757,762] name="cased"
    params: Identifier[763,767] name="kind"
    body: BlockStatement[769,868]
      body: SwitchStatement[772,866]
        discriminant: Identifier[780,784] name="kind"
        cases[0]: SwitchCase[790,833]
          test: Literal[795,796] value=0 raw="0"
          consequent[0]: VariableDeclaration[801,815] kind="let"
            declarations: VariableDeclarator[805,814]
              id: Identifier[805,809] name="made"
              init: ArrayExpression[812,814]
          consequent[1]: ReturnStatement[819,833]
            argument: Literal[826,832] value="zero" raw="\"zero\""
        cases[1]: SwitchCase[836,863]
          consequent: ReturnStatement[848,863]
            argument: Literal[855,862] value="other" raw="\"other\""
  body[11]: ExpressionStatement[869,878]
    expression: CallExpression[869,877]
      callee: Identifier[869,875] name="joined"
  body[12]: ExpressionStatement[879,923]
    expression: CallExpression[879,922]
      callee: MemberExpression[879,890]
        object: Identifier[879,886] name="console"
        property: Identifier[887,890] name="log"
      arguments[0]: CallExpression[891,901]
        callee: MemberExpression[891,899]
          object: Identifier[891,894] name="log"
          property: Identifier[895,899] name="join"
      arguments[1]: CallExpression[903,911]
        callee: Identifier[903,908] name="cased"
        arguments: Literal[909,910] value=0 raw="0"
      arguments[2]: CallExpression[913,921]
        callee: Identifier[913,918] name="cased"
        arguments: Literal[919,920] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var list = [1];
(
  function () {
    try {} catch (error) {
      var value;
    }
    switch (0) {
      case value = list[0]:
    }
  }
)();
function effects() {
  var kept;
  kept = log.push("effect"), log.push("after");
}
function compound() {
  var added = 1;
  added += 1;
  return "compound";
}
function deadZone(given) {
  const write = () => {
    late = given;
  };
  try {
    write();
  } catch (error) {
    log.push(error.name);
  }
  let late;
  write();
}
effects();
deadZone(1);
console.log(log.join(), compound());
function joined() {
  log.push("first");
  var declared = log.push("declared");
  log.push("last");
}
function cased(kind) {
  switch (kind) {
    case 0:
      let made = [];
      return "zero";
    default:
      return "other";
  }
}
joined();
console.log(log.join(), cased(0), cased(1));
```

## prints {"mode":"minify"}: code

```
var log=[];var list=[1];(function(){try{}catch(error){var value}switch(0){case value=list[0]:}})();function effects(){var kept;kept=log.push("effect"),log.push("after")}function compound(){var added=1;added+=1;return"compound"}function deadZone(given){const write=()=>{late=given};try{write()}catch(error){log.push(error.name)}let late;write()}effects();deadZone(1);console.log(log.join(),compound());function joined(){log.push("first");var declared=log.push("declared");log.push("last")}function cased(kind){switch(kind){case 0:let made=[];return"zero";default:return"other"}}joined();console.log(log.join(),cased(0),cased(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],list=[1];!function(){list[0]}();function effects(){log.push("effect"),log.push("after")}function compound(){return"compound"}function deadZone(given){let write=()=>{late=given};try{write()}catch(error){log.push(error.name)}let late;write()}effects(),deadZone(1),console.log(log.join(),compound());function joined(){log.push("first"),log.push("declared"),log.push("last")}function cased(kind){return kind===0?"zero":"other"}joined(),console.log(log.join(),cased(0),cased(1));
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
var log=[],list=[1];!function(){list[0]}();function effects(){log.push("effect"),log.push("after")}function compound(){return"compound"}function deadZone(given){let write=()=>{late=given};try{write()}catch(error){log.push(error.name)}let late;write()}effects(),deadZone(1),console.log(log.join(),compound());function joined(){log.push("first"),log.push("declared"),log.push("last")}function cased(kind){return kind===0?"zero":"other"}joined(),console.log(log.join(),cased(0),cased(1));
```

## prints {"mode":"minify","compress":{"keepClassnames":true,"keepFnames":true},"mangle":false}: code

```
var log=[],list=[1];!function(){list[0]}();function effects(){log.push("effect"),log.push("after")}function compound(){return"compound"}function deadZone(given){let write=()=>{late=given};try{write()}catch(error){log.push(error.name)}let late;write()}effects(),deadZone(1),console.log(log.join(),compound());function joined(){log.push("first"),log.push("declared"),log.push("last")}function cased(kind){return kind===0?"zero":"other"}joined(),console.log(log.join(),cased(0),cased(1));
```

## prints {"mode":"copy"}: code

```
// A `var` or `let` no read is left of goes, its plain writes printing their
// value alone; a `let` set before it is declared still throws.
var log = [];
var list = [1];
(function () {
	try {
	} catch (error) {
		var value;
	}
	switch (0) {
		case (value = list[0]):
	}
})();
function effects() {
	var kept;
	kept = log.push("effect"), log.push("after");
}
function compound() {
	var added = 1;
	added += 1;
	return "compound";
}
function deadZone(given) {
	const write = () => {
		late = given;
	};
	try {
		write();
	} catch (error) {
		log.push(error.name);
	}
	let late;
	write();
}
effects();
deadZone(1);
console.log(log.join(), compound());
function joined() {
	log.push("first");
	var declared = log.push("declared");
	log.push("last");
}
function cased(kind) {
	switch (kind) {
		case 0:
			let made = [];
			return "zero";
		default:
			return "other";
	}
}
joined();
console.log(log.join(), cased(0), cased(1));

```
