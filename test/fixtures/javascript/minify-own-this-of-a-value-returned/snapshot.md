## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,121|76,121|74,76]// const[122,127] name[128,131] =[132,133] [[134,135] ][135,136] ;[136,137] const[138,143] name[144,148] =[149,150] ([151,152] name[152,157] )[157,158] =>[159,161] name[162,165] .[165,166] name[166,170] ([170,171] name[171,177] ([177,178] name[178,183] )[183,184] )[184,185] ;[185,186] var[187,190] name[191,195] ;[195,196] function[197,205] name[206,211] ([211,212] name[212,217] ,[217,218] name[219,225] )[225,226] {[227,228] name[230,234] ([234,235] ([238,239] function[239,247] ([248,249] )[249,250] {[251,252] name[256,260] =[261,262] name[263,272] .[272,273] name[273,279] ;[279,280] return[284,290] name[291,295] ;[295,296] }[299,300] )[300,301] ([301,302] )[302,303] )[305,306] ;[306,307] name[309,313] ([313,314] ([317,318] function[318,326] ([327,328] )[328,329] {[330,331] name[335,339] =[340,341] [[342,343] name[343,352] [[352,353] num[353,354] ][354,355] ][355,356] ;[356,357] return[361,367] name[368,372] ;[372,373] }[376,377] )[377,378] ([378,379] num[379,380] )[380,381] .[381,382] name[382,388] +/-[389,390] name[391,395] [[395,396] num[396,397] ][397,398] )[400,401] ;[401,402] name[404,408] ([408,409] ([412,413] function[413,421] ([422,423] )[423,424] {[425,426] var[430,433] name[434,439] =[440,441] this[442,446] ==/!=/===/!==[447,450] name[451,460] ||[461,463] this[464,468] ==/!=/===/!==[469,472] name[473,483] ;[483,484] return[488,494] [[495,496] name[496,501] ][501,502] ;[502,503] }[506,507] )[507,508] ([508,509] )[509,510] [[510,511] num[511,512] ][512,513] )[515,516] ;[516,517] name[519,523] ([523,524] ([527,528] function[528,536] name[537,540] ([540,541] )[541,542] {[543,544] name[548,552] =[553,554] typeof[555,561] name[562,565] ;[565,566] return[570,576] name[577,581] ;[581,582] }[585,586] )[586,587] ([587,588] )[588,589] )[591,592] ;[592,593] name[595,599] ([599,600] ([603,604] function[604,612] ([613,614] name[614,618] )[618,619] {[620,621] name[625,629] .[629,630] name[630,634] =[635,636] num[637,638] ;[638,639] return[643,649] name[650,654] ;[654,655] }[658,659] )[659,660] ([660,661] this[661,665] )[665,666] .[666,667] name[667,671] )[673,674] ;[674,675] name[677,681] ([681,682] ([685,686] ([686,687] )[687,688] =>[689,691] {[692,693] name[697,701] =[702,703] name[704,713] .[713,714] name[714,720] ;[720,721] return[725,731] name[732,736] ;[736,737] }[740,741] )[741,742] ([742,743] )[743,744] )[746,747] ;[747,748] return[750,756] name[757,762] +/-[763,764] name[765,771] ;[771,772] }[773,774] name[775,779] ([779,780] name[780,785] .[785,786] name[786,790] ([790,791] {[791,792] }[792,793] ,[793,794] num[795,796] ,[796,797] num[798,799] )[799,800] )[800,801] ;[801,802] name[803,810] .[810,811] name[811,814] ([814,815] name[815,818] .[818,819] name[819,823] ([823,824] )[824,825] )[825,826] ;[826,827] end=828
```

## parses: tree

```
Program[0,828] sourceType="module"
  body[0]: VariableDeclaration[122,137] kind="const"
    declarations: VariableDeclarator[128,136]
      id: Identifier[128,131] name="log"
      init: ArrayExpression[134,136]
  body[1]: VariableDeclaration[138,186] kind="const"
    declarations: VariableDeclarator[144,185]
      id: Identifier[144,148] name="note"
      init: ArrowFunctionExpression[151,185] expression
        params: Identifier[152,157] name="value"
        body: CallExpression[162,185]
          callee: MemberExpression[162,170]
            object: Identifier[162,165] name="log"
            property: Identifier[166,170] name="push"
          arguments: CallExpression[171,184]
            callee: Identifier[171,177] name="String"
            arguments: Identifier[178,183] name="value"
  body[2]: VariableDeclaration[187,196] kind="var"
    declarations: VariableDeclarator[191,195]
      id: Identifier[191,195] name="kept"
  body[3]: FunctionDeclaration[197,774]
    id: Identifier[206,211] name="outer"
    params[0]: Identifier[212,217] name="first"
    params[1]: Identifier[219,225] name="second"
    body: BlockStatement[227,774]
      body[0]: ExpressionStatement[230,307]
        expression: CallExpression[230,306]
          callee: Identifier[230,234] name="note"
          arguments: CallExpression[238,303]
            callee: FunctionExpression[239,300]
              body: BlockStatement[251,300]
                body[0]: ExpressionStatement[256,280]
                  expression: AssignmentExpression[256,279] operator="="
                    left: Identifier[256,260] name="kept"
                    right: MemberExpression[263,279]
                      object: Identifier[263,272] name="arguments"
                      property: Identifier[273,279] name="length"
                body[1]: ReturnStatement[284,296]
                  argument: Identifier[291,295] name="kept"
      body[1]: ExpressionStatement[309,402]
        expression: CallExpression[309,401]
          callee: Identifier[309,313] name="note"
          arguments: BinaryExpression[317,398] operator="+"
            left: MemberExpression[317,388]
              object: CallExpression[317,381]
                callee: FunctionExpression[318,377]
                  body: BlockStatement[330,377]
                    body[0]: ExpressionStatement[335,357]
                      expression: AssignmentExpression[335,356] operator="="
                        left: Identifier[335,339] name="kept"
                        right: ArrayExpression[342,356]
                          elements: MemberExpression[343,355] computed
                            object: Identifier[343,352] name="arguments"
                            property: Literal[353,354] value=0 raw="0"
                    body[1]: ReturnStatement[361,373]
                      argument: Identifier[368,372] name="kept"
                arguments: Literal[379,380] value=7 raw="7"
              property: Identifier[382,388] name="length"
            right: MemberExpression[391,398] computed
              object: Identifier[391,395] name="kept"
              property: Literal[396,397] value=0 raw="0"
      body[2]: ExpressionStatement[404,517]
        expression: CallExpression[404,516]
          callee: Identifier[404,408] name="note"
          arguments: MemberExpression[412,513] computed
            object: CallExpression[412,510]
              callee: FunctionExpression[413,507]
                body: BlockStatement[425,507]
                  body[0]: VariableDeclaration[430,484] kind="var"
                    declarations: VariableDeclarator[434,483]
                      id: Identifier[434,439] name="plain"
                      init: LogicalExpression[442,483] operator="||"
                        left: BinaryExpression[442,460] operator="==="
                          left: ThisExpression[442,446]
                          right: Identifier[451,460] name="undefined"
                        right: BinaryExpression[464,483] operator="==="
                          left: ThisExpression[464,468]
                          right: Identifier[473,483] name="globalThis"
                  body[1]: ReturnStatement[488,503]
                    argument: ArrayExpression[495,502]
                      elements: Identifier[496,501] name="plain"
            property: Literal[511,512] value=0 raw="0"
      body[3]: ExpressionStatement[519,593]
        expression: CallExpression[519,592]
          callee: Identifier[519,523] name="note"
          arguments: CallExpression[527,589]
            callee: FunctionExpression[528,586]
              id: Identifier[537,540] name="own"
              body: BlockStatement[543,586]
                body[0]: ExpressionStatement[548,566]
                  expression: AssignmentExpression[548,565] operator="="
                    left: Identifier[548,552] name="kept"
                    right: UnaryExpression[555,565] prefix operator="typeof"
                      argument: Identifier[562,565] name="own"
                body[1]: ReturnStatement[570,582]
                  argument: Identifier[577,581] name="kept"
      body[4]: ExpressionStatement[595,675]
        expression: CallExpression[595,674]
          callee: Identifier[595,599] name="note"
          arguments: MemberExpression[603,671]
            object: CallExpression[603,666]
              callee: FunctionExpression[604,659]
                params: Identifier[614,618] name="self"
                body: BlockStatement[620,659]
                  body[0]: ExpressionStatement[625,639]
                    expression: AssignmentExpression[625,638] operator="="
                      left: MemberExpression[625,634]
                        object: Identifier[625,629] name="self"
                        property: Identifier[630,634] name="held"
                      right: Literal[637,638] value=1 raw="1"
                  body[1]: ReturnStatement[643,655]
                    argument: Identifier[650,654] name="self"
              arguments: ThisExpression[661,665]
            property: Identifier[667,671] name="held"
      body[5]: ExpressionStatement[677,748]
        expression: CallExpression[677,747]
          callee: Identifier[677,681] name="note"
          arguments: CallExpression[685,744]
            callee: ArrowFunctionExpression[686,741]
              body: BlockStatement[692,741]
                body[0]: ExpressionStatement[697,721]
                  expression: AssignmentExpression[697,720] operator="="
                    left: Identifier[697,701] name="kept"
                    right: MemberExpression[704,720]
                      object: Identifier[704,713] name="arguments"
                      property: Identifier[714,720] name="length"
                body[1]: ReturnStatement[725,737]
                  argument: Identifier[732,736] name="kept"
      body[6]: ReturnStatement[750,772]
        argument: BinaryExpression[757,771] operator="+"
          left: Identifier[757,762] name="first"
          right: Identifier[765,771] name="second"
  body[4]: ExpressionStatement[775,802]
    expression: CallExpression[775,801]
      callee: Identifier[775,779] name="note"
      arguments: CallExpression[780,800]
        callee: MemberExpression[780,790]
          object: Identifier[780,785] name="outer"
          property: Identifier[786,790] name="call"
        arguments[0]: ObjectExpression[791,793]
        arguments[1]: Literal[795,796] value=1 raw="1"
        arguments[2]: Literal[798,799] value=2 raw="2"
  body[5]: ExpressionStatement[803,827]
    expression: CallExpression[803,826]
      callee: MemberExpression[803,814]
        object: Identifier[803,810] name="console"
        property: Identifier[811,814] name="log"
      arguments: CallExpression[815,825]
        callee: MemberExpression[815,823]
          object: Identifier[815,818] name="log"
          property: Identifier[819,823] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => log.push(String(value));
var kept;
function outer(first, second) {
  note(
    function () {
      kept = arguments.length;
      return kept;
    }()
  );
  note(
    function () {
        kept = [arguments[0]];
        return kept;
      }(7)
        .length +
      kept[0]
  );
  note(
    function () {
      var plain = this === undefined || this === globalThis;
      return [plain];
    }()[0]
  );
  note(
    function own() {
      kept = typeof own;
      return kept;
    }()
  );
  note(
    function (self) {
      self.held = 1;
      return self;
    }(this)
      .held
  );
  note(
    (
      () => {
        kept = arguments.length;
        return kept;
      }
    )()
  );
  return first + second;
}
note(outer.call({}, 1, 2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>log.push(String(value));var kept;function outer(first,second){note(function(){kept=arguments.length;return kept}());note(function(){kept=[arguments[0]];return kept}(7).length+kept[0]);note(function(){var plain=this===undefined||this===globalThis;return[plain]}()[0]);note(function own(){kept=typeof own;return kept}());note(function(self){self.held=1;return self}(this).held);note((()=>{kept=arguments.length;return kept})());return first+second}note(outer.call({},1,2));console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=t=>log.push(String(t));var kept;function outer(t,e){return note(function(){return kept=arguments.length}()),note(function(){return kept=[arguments[0]]}(7).length+kept[0]),note(function(){return[this===void 0||this===globalThis]}()[0]),note(function t(){return kept=typeof t}()),note(function(t){return t.held=1,t}(this).held),note(kept=arguments.length),t+e}note(outer.call({},1,2)),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
const log=[],note=value=>log.push(String(value));var kept;function outer(first,second){return note(function(){return kept=arguments.length}()),note(function(){return kept=[arguments[0]]}(7).length+kept[0]),note(function(){return[this===void 0||this===globalThis]}()[0]),note(function own(){return kept=typeof own}()),note(function(self){return self.held=1,self}(this).held),note(kept=arguments.length),first+second}note(outer.call({},1,2)),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{}}: code

```
const log=[];const note=t=>log.push(String(t));var kept;function outer(t,e){note(function(){kept=arguments.length;return kept}());note(function(){kept=[arguments[0]];return kept}(7).length+kept[0]);note(function(){var t=this===undefined||this===globalThis;return[t]}()[0]);note(function t(){kept=typeof t;return kept}());note(function(t){t.held=1;return t}(this).held);note((()=>{kept=arguments.length;return kept})());return t+e}note(outer.call({},1,2));console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let t=[],e=e=>t.push(String(e));var n;e(function(t,o){return e(function(){return n=arguments.length}()),e(function(){return n=[arguments[0]]}(7).length+n[0]),e(function(){return[this===void 0||this===globalThis]}()[0]),e(function t(){return n=typeof t}()),e(function(t){return t.held=1,t}(this).held),e(n=arguments.length),t+o}.call({},1,2)),console.log(t.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"keepFnames":true}}: code

```
const log=[],note=t=>log.push(String(t));var kept;function outer(t,e){return note(function(){return kept=arguments.length}()),note(function(){return kept=[arguments[0]]}(7).length+kept[0]),note(function(){return[this===void 0||this===globalThis]}()[0]),note(function own(){return kept=typeof own}()),note(function(t){return t.held=1,t}(this).held),note(kept=arguments.length),t+e}note(outer.call({},1,2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A value a function called in place stores and returns still reads that
// function's own `this`, `arguments` and name.
const log = [];
const note = (value) => log.push(String(value));
var kept;
function outer(first, second) {
	note(
		(function () {
			kept = arguments.length;
			return kept;
		})()
	);
	note(
		(function () {
			kept = [arguments[0]];
			return kept;
		})(7).length + kept[0]
	);
	note(
		(function () {
			var plain = this === undefined || this === globalThis;
			return [plain];
		})()[0]
	);
	note(
		(function own() {
			kept = typeof own;
			return kept;
		})()
	);
	note(
		(function (self) {
			self.held = 1;
			return self;
		})(this).held
	);
	note(
		(() => {
			kept = arguments.length;
			return kept;
		})()
	);
	return first + second;
}
note(outer.call({}, 1, 2));
console.log(log.join());

```
