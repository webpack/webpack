## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] var[30,33] name[34,38] =[39,40] {[41,42] }[42,43] ;[43,44] function[46,54] name[55,62] ([62,63] name[63,68] ,[68,69] name[70,74] )[74,75] {[76,77] if[80,82] ([83,84] name[84,89] .[89,90] name[90,98] ==/!=/===/!==[99,102] name[103,112] )[112,113] return[114,120] name[121,126] .[126,127] name[127,135] ;[135,136] name[139,147] ([147,148] name[148,152] )[152,153] ;[153,154] return[157,163] false[164,169] ;[169,170] }[172,173] function[175,183] name[184,192] ([192,193] name[193,197] )[197,198] {[199,200] if[203,205] ([206,207] name[207,211] [[211,212] name[212,216] ][216,217] ==/!=/===/!==[218,221] true[222,226] )[226,227] {[228,229] name[233,237] [[237,238] name[238,242] ][242,243] =[244,245] true[246,250] ;[250,251] name[255,258] .[258,259] name[259,263] ([263,264] string[264,271|265,270]="warn " +/-[272,273] name[274,278] )[278,279] ;[279,280] }[283,284] }[286,287] comment[289,363|291,363|289,291]// comment[365,423|367,423|365,367]// function[425,433] name[434,438] ([438,439] name[439,444] )[444,445] {[446,447] var[450,453] name[454,457] =[458,459] string[460,462|461,461]="" ;[462,463] for[466,469] ([470,471] var[471,474] name[475,476] =[477,478] num[479,480] ;[480,481] name[482,483] </>/<=/>=[484,485] name[486,491] .[491,492] name[492,498] ;[498,499] name[500,501] ++/--[501,503] )[503,504] {[505,506] if[510,512] ([513,514] name[514,519] [[519,520] name[520,521] ][521,522] </>/<=/>=[523,524] num[525,526] )[526,527] {[528,529] name[534,537] _=[538,540] string[541,544|542,543]="-" ;[544,545] continue[550,558] ;[558,559] }[563,564] if[568,570] ([571,572] name[572,577] [[577,578] name[578,579] ][579,580] ==/!=/===/!==[581,584] num[585,586] )[586,587] {[588,589] name[594,597] _=[598,600] string[601,604|602,603]="0" ;[604,605] }[609,610] else[611,615] if[616,618] ([619,620] name[620,625] [[625,626] name[626,627] ][627,628] </>/<=/>=[629,630] num[631,632] )[632,633] {[634,635] name[640,643] _=[644,646] string[647,650|648,649]="+" ;[650,651] }[655,656] }[659,660] return[663,669] name[670,673] ;[673,674] }[676,677] name[679,682] .[682,683] name[683,687] ([687,688] name[688,695] ([695,696] {[696,697] name[698,706] :[706,707] true[708,712] }[713,714] ,[714,715] string[716,719|717,718]="a" )[719,720] ,[720,721] name[722,729] ([729,730] {[730,731] }[731,732] ,[732,733] string[734,737|735,736]="b" )[737,738] ,[738,739] name[740,747] ([747,748] {[748,749] }[749,750] ,[750,751] string[752,755|753,754]="b" )[755,756] )[756,757] ;[757,758] name[760,763] .[763,764] name[764,768] ([768,769] name[769,773] ([773,774] [[774,775] +/-[775,776] num[776,777] ,[777,778] num[779,780] ,[780,781] num[782,783] ,[783,784] num[785,786] ][786,787] )[787,788] )[788,789] ;[789,790] }[791,792] )[792,793] ([793,794] )[794,795] ;[795,796] name[797,804] .[804,805] name[805,808] ([808,809] name[809,812] .[812,813] name[813,817] ([817,818] )[818,819] )[819,820] ;[820,821] end=822
```

## parses: tree

```
Program[0,822] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,796]
    expression: CallExpression[14,795]
      callee: FunctionExpression[15,792]
        body: BlockStatement[27,792]
          body[0]: VariableDeclaration[30,44] kind="var"
            declarations: VariableDeclarator[34,43]
              id: Identifier[34,38] name="seen"
              init: ObjectExpression[41,43]
          body[1]: FunctionDeclaration[46,173]
            id: Identifier[55,62] name="allowed"
            params[0]: Identifier[63,68] name="rules"
            params[1]: Identifier[70,74] name="name"
            body: BlockStatement[76,173]
              body[0]: IfStatement[80,136]
                test: BinaryExpression[84,112] operator="!=="
                  left: MemberExpression[84,98]
                    object: Identifier[84,89] name="rules"
                    property: Identifier[90,98] name="fallback"
                  right: Identifier[103,112] name="undefined"
                consequent: ReturnStatement[114,136]
                  argument: MemberExpression[121,135]
                    object: Identifier[121,126] name="rules"
                    property: Identifier[127,135] name="fallback"
              body[1]: ExpressionStatement[139,154]
                expression: CallExpression[139,153]
                  callee: Identifier[139,147] name="warnOnce"
                  arguments: Identifier[148,152] name="name"
              body[2]: ReturnStatement[157,170]
                argument: Literal[164,169] value=false raw="false"
          body[2]: FunctionDeclaration[175,287]
            id: Identifier[184,192] name="warnOnce"
            params: Identifier[193,197] name="name"
            body: BlockStatement[199,287]
              body: IfStatement[203,284]
                test: BinaryExpression[207,226] operator="!=="
                  left: MemberExpression[207,217] computed
                    object: Identifier[207,211] name="seen"
                    property: Identifier[212,216] name="name"
                  right: Literal[222,226] value=true raw="true"
                consequent: BlockStatement[228,284]
                  body[0]: ExpressionStatement[233,251]
                    expression: AssignmentExpression[233,250] operator="="
                      left: MemberExpression[233,243] computed
                        object: Identifier[233,237] name="seen"
                        property: Identifier[238,242] name="name"
                      right: Literal[246,250] value=true raw="true"
                  body[1]: ExpressionStatement[255,280]
                    expression: CallExpression[255,279]
                      callee: MemberExpression[255,263]
                        object: Identifier[255,258] name="log"
                        property: Identifier[259,263] name="push"
                      arguments: BinaryExpression[264,278] operator="+"
                        left: Literal[264,271] value="warn " raw="\"warn \""
                        right: Identifier[274,278] name="name"
          body[3]: FunctionDeclaration[425,677]
            id: Identifier[434,438] name="walk"
            params: Identifier[439,444] name="items"
            body: BlockStatement[446,677]
              body[0]: VariableDeclaration[450,463] kind="var"
                declarations: VariableDeclarator[454,462]
                  id: Identifier[454,457] name="out"
                  init: Literal[460,462] raw="\"\""
              body[1]: ForStatement[466,660]
                init: VariableDeclaration[471,480] kind="var"
                  declarations: VariableDeclarator[475,480]
                    id: Identifier[475,476] name="i"
                    init: Literal[479,480] value=0 raw="0"
                test: BinaryExpression[482,498] operator="<"
                  left: Identifier[482,483] name="i"
                  right: MemberExpression[486,498]
                    object: Identifier[486,491] name="items"
                    property: Identifier[492,498] name="length"
                update: UpdateExpression[500,503] operator="++"
                  argument: Identifier[500,501] name="i"
                body: BlockStatement[505,660]
                  body[0]: IfStatement[510,564]
                    test: BinaryExpression[514,526] operator="<"
                      left: MemberExpression[514,522] computed
                        object: Identifier[514,519] name="items"
                        property: Identifier[520,521] name="i"
                      right: Literal[525,526] value=0 raw="0"
                    consequent: BlockStatement[528,564]
                      body[0]: ExpressionStatement[534,545]
                        expression: AssignmentExpression[534,544] operator="+="
                          left: Identifier[534,537] name="out"
                          right: Literal[541,544] value="-" raw="\"-\""
                      body[1]: ContinueStatement[550,559]
                  body[1]: IfStatement[568,656]
                    test: BinaryExpression[572,586] operator="==="
                      left: MemberExpression[572,580] computed
                        object: Identifier[572,577] name="items"
                        property: Identifier[578,579] name="i"
                      right: Literal[585,586] value=0 raw="0"
                    consequent: BlockStatement[588,610]
                      body: ExpressionStatement[594,605]
                        expression: AssignmentExpression[594,604] operator="+="
                          left: Identifier[594,597] name="out"
                          right: Literal[601,604] value="0" raw="\"0\""
                    alternate: IfStatement[616,656]
                      test: BinaryExpression[620,632] operator=">"
                        left: MemberExpression[620,628] computed
                          object: Identifier[620,625] name="items"
                          property: Identifier[626,627] name="i"
                        right: Literal[631,632] value=5 raw="5"
                      consequent: BlockStatement[634,656]
                        body: ExpressionStatement[640,651]
                          expression: AssignmentExpression[640,650] operator="+="
                            left: Identifier[640,643] name="out"
                            right: Literal[647,650] value="+" raw="\"+\""
              body[2]: ReturnStatement[663,674]
                argument: Identifier[670,673] name="out"
          body[4]: ExpressionStatement[679,758]
            expression: CallExpression[679,757]
              callee: MemberExpression[679,687]
                object: Identifier[679,682] name="log"
                property: Identifier[683,687] name="push"
              arguments[0]: CallExpression[688,720]
                callee: Identifier[688,695] name="allowed"
                arguments[0]: ObjectExpression[696,714]
                  properties: Property[698,712] kind="init"
                    key: Identifier[698,706] name="fallback"
                    value: Literal[708,712] value=true raw="true"
                arguments[1]: Literal[716,719] value="a" raw="\"a\""
              arguments[1]: CallExpression[722,738]
                callee: Identifier[722,729] name="allowed"
                arguments[0]: ObjectExpression[730,732]
                arguments[1]: Literal[734,737] value="b" raw="\"b\""
              arguments[2]: CallExpression[740,756]
                callee: Identifier[740,747] name="allowed"
                arguments[0]: ObjectExpression[748,750]
                arguments[1]: Literal[752,755] value="b" raw="\"b\""
          body[5]: ExpressionStatement[760,790]
            expression: CallExpression[760,789]
              callee: MemberExpression[760,768]
                object: Identifier[760,763] name="log"
                property: Identifier[764,768] name="push"
              arguments: CallExpression[769,788]
                callee: Identifier[769,773] name="walk"
                arguments: ArrayExpression[774,787]
                  elements[0]: UnaryExpression[775,777] prefix operator="-"
                    argument: Literal[776,777] value=1 raw="1"
                  elements[1]: Literal[779,780] value=0 raw="0"
                  elements[2]: Literal[782,783] value=3 raw="3"
                  elements[3]: Literal[785,786] value=9 raw="9"
  body[2]: ExpressionStatement[797,821]
    expression: CallExpression[797,820]
      callee: MemberExpression[797,808]
        object: Identifier[797,804] name="console"
        property: Identifier[805,808] name="log"
      arguments: CallExpression[809,819]
        callee: MemberExpression[809,817]
          object: Identifier[809,812] name="log"
          property: Identifier[813,817] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function() {
    var seen = {};
    function allowed(rules, name) {
      if (rules.fallback !== undefined) return rules.fallback;
      warnOnce(name);
      return false;
    }
    function warnOnce(name) {
      if (seen[name] !== true) {
        seen[name] = true;
        log.push("warn " + name);
      }
    }
    function walk(items) {
      var out = "";
      for (var i = 0; i < items.length; i++) {
        if (items[i] < 0) {
          out += "-";
          continue;
        }
        if (items[i] === 0) {
          out += "0";
        } else if (items[i] > 5) {
          out += "+";
        }
      }
      return out;
    }
    log.push(
      allowed({ fallback: true }, "a"),
      allowed({}, "b"),
      allowed({}, "b")
    );
    log.push(walk([-1, 0, 3, 9]));
  }
)();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];(function(){var seen={};function allowed(rules,name){if(rules.fallback!==undefined)return rules.fallback;warnOnce(name);return false}function warnOnce(name){if(seen[name]!==true){seen[name]=true;log.push("warn "+name)}}function walk(items){var out="";for(var i=0;i<items.length;i++){if(items[i]<0){out+="-";continue}if(items[i]===0){out+="0"}else if(items[i]>5){out+="+"}}return out}log.push(allowed({fallback:true},"a"),allowed({},"b"),allowed({},"b"));log.push(walk([-1,0,3,9]))})();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];(function(){var seen={};function allowed(rules,name){if(rules.fallback!==void 0)return rules.fallback;seen[name]!==!0&&(seen[name]=!0,log.push("warn "+name));return!1}log.push(allowed({fallback:!0},"a"),allowed({},"b"),allowed({},"b")),log.push(function(items){for(var out="",i=0;i<items.length;i++)if(items[i]<0)out+="-";else items[i]===0?out+="0":items[i]>5&&(out+="+");return out}([-1,0,3,9]))})();console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];(function(){var seen={};function allowed(rules,name){if(rules.fallback!==void 0)return rules.fallback;seen[name]!==!0&&(seen[name]=!0,log.push(`warn `+name));return!1}log.push(allowed({fallback:!0},`a`),allowed({},`b`),allowed({},`b`)),log.push(function(items){for(var out=``,i=0;i<items.length;i++)if(items[i]<0)out+=`-`;else items[i]===0?out+=`0`:items[i]>5&&(out+=`+`);return out}([-1,0,3,9]))})();console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
(function () {
	var seen = {};
	function allowed(rules, name) {
		if (rules.fallback !== undefined) return rules.fallback;
		warnOnce(name);
		return false;
	}
	function warnOnce(name) {
		if (seen[name] !== true) {
			seen[name] = true;
			log.push("warn " + name);
		}
	}
	// Its `else if` with no last `else` makes the printer count the program's
	// `if`s while it finds the form of the `if` in `allowed`.
	function walk(items) {
		var out = "";
		for (var i = 0; i < items.length; i++) {
			if (items[i] < 0) {
				out += "-";
				continue;
			}
			if (items[i] === 0) {
				out += "0";
			} else if (items[i] > 5) {
				out += "+";
			}
		}
		return out;
	}
	log.push(allowed({ fallback: true }, "a"), allowed({}, "b"), allowed({}, "b"));
	log.push(walk([-1, 0, 3, 9]));
})();
console.log(log.join());

```
