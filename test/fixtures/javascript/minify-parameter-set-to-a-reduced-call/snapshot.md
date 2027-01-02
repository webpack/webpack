## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,120|76,120|74,76]// const[121,126] name[127,130] =[131,132] [[133,134] ][134,135] ;[135,136] const[137,142] name[143,147] =[148,149] ([150,151] ...[151,154] name[154,160] )[160,161] =>[162,164] ([165,166] name[166,169] .[169,170] name[170,174] ([174,175] name[175,181] .[181,182] name[182,186] ([186,187] )[187,188] )[188,189] ,[189,190] name[191,197] [[197,198] num[198,199] ][199,200] )[200,201] ;[201,202] ([203,204] function[204,212] ([213,214] )[214,215] {[216,217] function[219,227] name[228,233] ([233,234] )[234,235] {[236,237] name[240,244] ([244,245] num[245,246] )[246,247] ;[247,248] name[251,255] ([255,256] num[256,257] )[257,258] ;[258,259] return[262,268] num[269,270] ;[270,271] }[273,274] function[276,284] name[285,291] ([291,292] name[292,297] )[297,298] {[299,300] var[303,306] name[307,312] =[313,314] [[315,316] name[316,322] ([322,323] name[323,328] )[328,329] ][329,330] ;[330,331] }[333,334] name[336,342] ([342,343] name[343,348] ([348,349] )[349,350] )[350,351] ;[351,352] }[353,354] )[354,355] ([355,356] )[356,357] ;[357,358] ([359,360] function[360,368] ([369,370] )[370,371] {[372,373] function[375,383] name[384,388] ([388,389] name[389,392] ,[392,393] name[394,399] )[399,400] {[401,402] name[405,409] ([409,410] name[410,413] ,[413,414] name[415,420] )[420,421] ;[421,422] return[425,431] name[432,436] ([436,437] num[437,438] ,[438,439] string[440,447|441,446]="given" )[447,448] +/-[449,450] num[451,452] ;[452,453] }[455,456] function[458,466] name[467,471] ([471,472] name[472,477] )[477,478] {[479,480] name[483,486] name[487,490] =[491,492] name[493,497] ([497,498] name[498,502] ([502,503] num[503,504] )[504,505] )[505,506] ;[506,507] var[510,513] name[514,519] =[520,521] [[522,523] name[523,529] ([529,530] name[530,535] )[535,536] .[536,537] name[537,544] ([544,545] regexp[545,549|546,547|548,549]=/1/g ,[549,550] string[551,554|552,553]="y" )[554,555] ][555,556] ;[556,557] return[560,566] name[567,571] ([571,572] name[572,577] )[577,578] ==/!=/===/!==[579,582] name[583,586] ?[587,588] name[589,594] :[595,596] name[597,603] ([603,604] name[604,607] )[607,608] ;[608,609] }[611,612] name[614,618] ([618,619] name[619,623] ([623,624] num[624,625] ,[625,626] num[627,628] )[628,629] )[629,630] ;[630,631] name[633,637] ([637,638] string[638,643|639,642]="end" )[643,644] ;[644,645] }[646,647] )[647,648] ([648,649] )[649,650] ;[650,651] name[652,659] .[659,660] name[660,663] ([663,664] name[664,667] .[667,668] name[668,672] ([672,673] string[673,676|674,675]="|" )[676,677] )[677,678] ;[678,679] end=680
```

## parses: tree

```
Program[0,680] sourceType="module"
  body[0]: VariableDeclaration[121,136] kind="const"
    declarations: VariableDeclarator[127,135]
      id: Identifier[127,130] name="log"
      init: ArrayExpression[133,135]
  body[1]: VariableDeclaration[137,202] kind="const"
    declarations: VariableDeclarator[143,201]
      id: Identifier[143,147] name="note"
      init: ArrowFunctionExpression[150,201] expression
        params: RestElement[151,160]
          argument: Identifier[154,160] name="values"
        body: SequenceExpression[166,200]
          expressions[0]: CallExpression[166,189]
            callee: MemberExpression[166,174]
              object: Identifier[166,169] name="log"
              property: Identifier[170,174] name="push"
            arguments: CallExpression[175,188]
              callee: MemberExpression[175,186]
                object: Identifier[175,181] name="values"
                property: Identifier[182,186] name="join"
          expressions[1]: MemberExpression[191,200] computed
            object: Identifier[191,197] name="values"
            property: Literal[198,199] value=0 raw="0"
  body[2]: ExpressionStatement[203,358]
    expression: CallExpression[203,357]
      callee: FunctionExpression[204,354]
        body: BlockStatement[216,354]
          body[0]: FunctionDeclaration[219,274]
            id: Identifier[228,233] name="first"
            body: BlockStatement[236,274]
              body[0]: ExpressionStatement[240,248]
                expression: CallExpression[240,247]
                  callee: Identifier[240,244] name="note"
                  arguments: Literal[245,246] value=1 raw="1"
              body[1]: ExpressionStatement[251,259]
                expression: CallExpression[251,258]
                  callee: Identifier[251,255] name="note"
                  arguments: Literal[256,257] value=2 raw="2"
              body[2]: ReturnStatement[262,271]
                argument: Literal[269,270] value=0 raw="0"
          body[1]: FunctionDeclaration[276,334]
            id: Identifier[285,291] name="second"
            params: Identifier[292,297] name="value"
            body: BlockStatement[299,334]
              body: VariableDeclaration[303,331] kind="var"
                declarations: VariableDeclarator[307,330]
                  id: Identifier[307,312] name="texts"
                  init: ArrayExpression[315,330]
                    elements: CallExpression[316,329]
                      callee: Identifier[316,322] name="String"
                      arguments: Identifier[323,328] name="value"
          body[2]: ExpressionStatement[336,352]
            expression: CallExpression[336,351]
              callee: Identifier[336,342] name="second"
              arguments: CallExpression[343,350]
                callee: Identifier[343,348] name="first"
  body[3]: ExpressionStatement[359,651]
    expression: CallExpression[359,650]
      callee: FunctionExpression[360,647]
        body: BlockStatement[372,647]
          body[0]: FunctionDeclaration[375,456]
            id: Identifier[384,388] name="give"
            params[0]: Identifier[389,392] name="key"
            params[1]: Identifier[394,399] name="value"
            body: BlockStatement[401,456]
              body[0]: ExpressionStatement[405,422]
                expression: CallExpression[405,421]
                  callee: Identifier[405,409] name="note"
                  arguments[0]: Identifier[410,413] name="key"
                  arguments[1]: Identifier[415,420] name="value"
              body[1]: ReturnStatement[425,453]
                argument: BinaryExpression[432,452] operator="-"
                  left: CallExpression[432,448]
                    callee: Identifier[432,436] name="note"
                    arguments[0]: Literal[437,438] value=6 raw="6"
                    arguments[1]: Literal[440,447] value="given" raw="\"given\""
                  right: Literal[451,452] value=5 raw="5"
          body[1]: FunctionDeclaration[458,612]
            id: Identifier[467,471] name="take"
            params: Identifier[472,477] name="value"
            body: BlockStatement[479,612]
              body[0]: VariableDeclaration[483,507] kind="let"
                declarations: VariableDeclarator[487,506]
                  id: Identifier[487,490] name="set"
                  init: CallExpression[493,506]
                    callee: Identifier[493,497] name="note"
                    arguments: CallExpression[498,505]
                      callee: Identifier[498,502] name="note"
                      arguments: Literal[503,504] value=3 raw="3"
              body[1]: VariableDeclaration[510,557] kind="var"
                declarations: VariableDeclarator[514,556]
                  id: Identifier[514,519] name="texts"
                  init: ArrayExpression[522,556]
                    elements: CallExpression[523,555]
                      callee: MemberExpression[523,544]
                        object: CallExpression[523,536]
                          callee: Identifier[523,529] name="String"
                          arguments: Identifier[530,535] name="value"
                        property: Identifier[537,544] name="replace"
                      arguments[0]: Literal[545,549] raw="/1/g"
                      arguments[1]: Literal[551,554] value="y" raw="\"y\""
              body[2]: ReturnStatement[560,609]
                argument: ConditionalExpression[567,608]
                  test: BinaryExpression[567,586] operator="==="
                    left: CallExpression[567,578]
                      callee: Identifier[567,571] name="note"
                      arguments: Identifier[572,577] name="value"
                    right: Identifier[583,586] name="set"
                  consequent: Identifier[589,594] name="value"
                  alternate: CallExpression[597,608]
                    callee: Identifier[597,603] name="String"
                    arguments: Identifier[604,607] name="set"
          body[2]: ExpressionStatement[614,631]
            expression: CallExpression[614,630]
              callee: Identifier[614,618] name="take"
              arguments: CallExpression[619,629]
                callee: Identifier[619,623] name="give"
                arguments[0]: Literal[624,625] value=4 raw="4"
                arguments[1]: Literal[627,628] value=5 raw="5"
          body[3]: ExpressionStatement[633,645]
            expression: CallExpression[633,644]
              callee: Identifier[633,637] name="note"
              arguments: Literal[638,643] value="end" raw="\"end\""
  body[4]: ExpressionStatement[652,679]
    expression: CallExpression[652,678]
      callee: MemberExpression[652,663]
        object: Identifier[652,659] name="console"
        property: Identifier[660,663] name="log"
      arguments: CallExpression[664,677]
        callee: MemberExpression[664,672]
          object: Identifier[664,667] name="log"
          property: Identifier[668,672] name="join"
        arguments: Literal[673,676] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (...values) => (log.push(values.join()), values[0]);
(
  function () {
    function first() {
      note(1);
      note(2);
      return 0;
    }
    function second(value) {
      var texts = [String(value)];
    }
    second(first());
  }
)();
(
  function () {
    function give(key, value) {
      note(key, value);
      return note(6, "given") - 5;
    }
    function take(value) {
      let set = note(note(3));
      var texts = [String(value).replace(/1/g, "y")];
      return note(value) === set ? value : String(set);
    }
    take(give(4, 5));
    note("end");
  }
)();
console.log(log.join("|"));
```

## prints {"mode":"minify"}: code

```
const log=[];const note=(...values)=>(log.push(values.join()),values[0]);(function(){function first(){note(1);note(2);return 0}function second(value){var texts=[String(value)]}second(first())})();(function(){function give(key,value){note(key,value);return note(6,"given")-5}function take(value){let set=note(note(3));var texts=[String(value).replace(/1/g,"y")];return note(value)===set?value:String(set)}take(give(4,5));note("end")})();console.log(log.join("|"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],note=(...values)=>(log.push(values.join()),values[0]);!function(){var value1;note(1),note(2),String(value1=0)}();{var value=(note(4,5),note(6,"given")-5);let set=note(note(3));String(value).replace(/1/g,"y"),note(value)===set||String(set)}note("end"),console.log(log.join("|"));
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
const log=[],note=(...n)=>(log.push(n.join()),n[0]);!function(n){String(n)}((note(1),note(2),0)),function(n){let o=note(note(3));String(n).replace(/1/g,`y`),note(n)===o||String(o)}((note(4,5),note(6,`given`)-5)),note(`end`),console.log(log.join(`|`));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"toplevel":true}: code

```
let e=[],n=(...n)=>(e.push(n.join()),n[0]);!function(e){String(e)}((n(1),n(2),0)),function(e){let t=n(n(3));String(e).replace(/1/g,"y"),n(e)===t||String(t)}((n(4,5),n(6,"given")-5)),n("end"),console.log(e.join("|"));
```

## prints {"mode":"copy"}: code

```
// A parameter declared at its call is set to what a call printing as its
// value gives, with all that call runs first.
const log = [];
const note = (...values) => (log.push(values.join()), values[0]);
(function () {
	function first() {
		note(1);
		note(2);
		return 0;
	}
	function second(value) {
		var texts = [String(value)];
	}
	second(first());
})();
(function () {
	function give(key, value) {
		note(key, value);
		return note(6, "given") - 5;
	}
	function take(value) {
		let set = note(note(3));
		var texts = [String(value).replace(/1/g, "y")];
		return note(value) === set ? value : String(set);
	}
	take(give(4, 5));
	note("end");
})();
console.log(log.join("|"));

```
