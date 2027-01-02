## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,23] =[24,25] [[26,27] ][27,28] ;[28,29] function[31,39] name[40,45] ([45,46] name[46,50] )[50,51] {[52,53] name[56,59] .[59,60] name[60,64] ([64,65] name[65,69] )[69,70] ;[70,71] return[74,80] name[81,85] .[85,86] name[86,92] </>/<=/>=[93,94] num[95,96] ;[96,97] }[99,100] function[102,110] name[111,117] ([117,118] name[118,125] )[125,126] {[127,128] name[131,134] .[134,135] name[135,139] ([139,140] name[140,144] .[144,145] name[145,154] ([154,155] name[155,162] )[162,163] )[163,164] ;[164,165] }[167,168] function[170,178] name[179,182] ([182,183] name[183,188] )[188,189] {[190,191] var[194,197] name[198,204] =[205,206] !/~[207,208] name[208,213] ([213,214] string[214,220|215,219]="from" )[220,221] ;[221,222] name[225,231] ([231,232] {[232,233] name[234,240] :[240,241] string[242,249|243,248]="Array" ,[249,250] name[251,255] :[255,256] !/~[257,258] num[258,259] ,[259,260] name[261,267] :[267,268] name[269,275] }[276,277] )[277,278] ;[278,279] var[282,285] name[286,294] =[295,296] name[297,302] ([302,303] string[303,307|304,306]="of" )[307,308] ;[308,309] name[312,318] ([318,319] {[319,320] name[321,327] :[327,328] +/-[329,330] num[330,331] ,[331,332] name[333,340] :[340,341] void[342,346] num[347,348] ,[348,349] name[350,354] :[354,355] typeof[356,362] num[363,364] ,[364,365] name[366,372] :[372,373] name[374,382] }[383,384] )[384,385] ;[385,386] var[389,392] name[393,397] =[398,399] name[400,405] ([405,406] string[406,412|407,411]="keys" )[412,413] ;[413,414] name[417,423] ([423,424] {[424,425] name[426,430] :[430,431] !/~[432,433] name[433,438] ,[438,439] name[440,446] :[446,447] name[448,452] }[453,454] )[454,455] ;[455,456] }[458,459] name[461,464] ([464,465] num[465,466] )[466,467] ;[467,468] name[470,477] .[477,478] name[478,481] ([481,482] name[482,485] .[485,486] name[486,490] ([490,491] )[491,492] )[492,493] ;[493,494] }[495,496] )[496,497] ([497,498] )[498,499] ;[499,500] end=501
```

## parses: tree

```
Program[0,501] sourceType="module"
  body: ExpressionStatement[0,500]
    expression: CallExpression[0,499]
      callee: FunctionExpression[1,496]
        body: BlockStatement[13,496]
          body[0]: VariableDeclaration[16,29] kind="var"
            declarations: VariableDeclarator[20,28]
              id: Identifier[20,23] name="log"
              init: ArrayExpression[26,28]
          body[1]: FunctionDeclaration[31,100]
            id: Identifier[40,45] name="check"
            params: Identifier[46,50] name="name"
            body: BlockStatement[52,100]
              body[0]: ExpressionStatement[56,71]
                expression: CallExpression[56,70]
                  callee: MemberExpression[56,64]
                    object: Identifier[56,59] name="log"
                    property: Identifier[60,64] name="push"
                  arguments: Identifier[65,69] name="name"
              body[1]: ReturnStatement[74,97]
                argument: BinaryExpression[81,96] operator=">"
                  left: MemberExpression[81,92]
                    object: Identifier[81,85] name="name"
                    property: Identifier[86,92] name="length"
                  right: Literal[95,96] value=3 raw="3"
          body[2]: FunctionDeclaration[102,168]
            id: Identifier[111,117] name="define"
            params: Identifier[118,125] name="options"
            body: BlockStatement[127,168]
              body: ExpressionStatement[131,165]
                expression: CallExpression[131,164]
                  callee: MemberExpression[131,139]
                    object: Identifier[131,134] name="log"
                    property: Identifier[135,139] name="push"
                  arguments: CallExpression[140,163]
                    callee: MemberExpression[140,154]
                      object: Identifier[140,144] name="JSON"
                      property: Identifier[145,154] name="stringify"
                    arguments: Identifier[155,162] name="options"
          body[3]: FunctionDeclaration[170,459]
            id: Identifier[179,182] name="run"
            params: Identifier[183,188] name="other"
            body: BlockStatement[190,459]
              body[0]: VariableDeclaration[194,222] kind="var"
                declarations: VariableDeclarator[198,221]
                  id: Identifier[198,204] name="forced"
                  init: UnaryExpression[207,221] prefix operator="!"
                    argument: CallExpression[208,221]
                      callee: Identifier[208,213] name="check"
                      arguments: Literal[214,220] value="from" raw="\"from\""
              body[1]: ExpressionStatement[225,279]
                expression: CallExpression[225,278]
                  callee: Identifier[225,231] name="define"
                  arguments: ObjectExpression[232,277]
                    properties[0]: Property[234,249] kind="init"
                      key: Identifier[234,240] name="target"
                      value: Literal[242,249] value="Array" raw="\"Array\""
                    properties[1]: Property[251,259] kind="init"
                      key: Identifier[251,255] name="stat"
                      value: UnaryExpression[257,259] prefix operator="!"
                        argument: Literal[258,259] value=0 raw="0"
                    properties[2]: Property[261,275] kind="init"
                      key: Identifier[261,267] name="forced"
                      value: Identifier[269,275] name="forced"
              body[2]: VariableDeclaration[282,309] kind="var"
                declarations: VariableDeclarator[286,308]
                  id: Identifier[286,294] name="negative"
                  init: CallExpression[297,308]
                    callee: Identifier[297,302] name="check"
                    arguments: Literal[303,307] value="of" raw="\"of\""
              body[3]: ExpressionStatement[312,386]
                expression: CallExpression[312,385]
                  callee: Identifier[312,318] name="define"
                  arguments: ObjectExpression[319,384]
                    properties[0]: Property[321,331] kind="init"
                      key: Identifier[321,327] name="offset"
                      value: UnaryExpression[329,331] prefix operator="-"
                        argument: Literal[330,331] value=1 raw="1"
                    properties[1]: Property[333,348] kind="init"
                      key: Identifier[333,340] name="missing"
                      value: UnaryExpression[342,348] prefix operator="void"
                        argument: Literal[347,348] value=0 raw="0"
                    properties[2]: Property[350,364] kind="init"
                      key: Identifier[350,354] name="kind"
                      value: UnaryExpression[356,364] prefix operator="typeof"
                        argument: Literal[363,364] value=1 raw="1"
                    properties[3]: Property[366,382] kind="init"
                      key: Identifier[366,372] name="forced"
                      value: Identifier[374,382] name="negative"
              body[4]: VariableDeclaration[389,414] kind="var"
                declarations: VariableDeclarator[393,413]
                  id: Identifier[393,397] name="read"
                  init: CallExpression[400,413]
                    callee: Identifier[400,405] name="check"
                    arguments: Literal[406,412] value="keys" raw="\"keys\""
              body[5]: ExpressionStatement[417,456]
                expression: CallExpression[417,455]
                  callee: Identifier[417,423] name="define"
                  arguments: ObjectExpression[424,454]
                    properties[0]: Property[426,438] kind="init"
                      key: Identifier[426,430] name="flag"
                      value: UnaryExpression[432,438] prefix operator="!"
                        argument: Identifier[433,438] name="other"
                    properties[1]: Property[440,452] kind="init"
                      key: Identifier[440,446] name="forced"
                      value: Identifier[448,452] name="read"
          body[4]: ExpressionStatement[461,468]
            expression: CallExpression[461,467]
              callee: Identifier[461,464] name="run"
              arguments: Literal[465,466] value=1 raw="1"
          body[5]: ExpressionStatement[470,494]
            expression: CallExpression[470,493]
              callee: MemberExpression[470,481]
                object: Identifier[470,477] name="console"
                property: Identifier[478,481] name="log"
              arguments: CallExpression[482,492]
                callee: MemberExpression[482,490]
                  object: Identifier[482,485] name="log"
                  property: Identifier[486,490] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var log = [];
    function check(name) {
      log.push(name);
      return name.length > 3;
    }
    function define(options) {
      log.push(JSON.stringify(options));
    }
    function run(other) {
      var forced = !check("from");
      define({ target: "Array", stat: !0, forced: forced });
      var negative = check("of");
      define({ offset: -1, missing: void 0, kind: typeof 1, forced: negative });
      var read = check("keys");
      define({ flag: !other, forced: read });
    }
    run(1);
    console.log(log.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var log=[];function check(name){log.push(name);return name.length>3}function define(options){log.push(JSON.stringify(options))}function run(other){var forced=!check("from");define({target:"Array",stat:!0,forced:forced});var negative=check("of");define({offset:-1,missing:void 0,kind:typeof 1,forced:negative});var read=check("keys");define({flag:!other,forced:read})}run(1);console.log(log.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){var e=[];function n(n){return e.push(n),n.length>3}function o(n){e.push(JSON.stringify(n))}o({target:"Array",stat:!0,forced:!n("from")}),o({offset:-1,missing:void 0,kind:"number",forced:n("of")}),o({flag:!1,forced:n("keys")}),console.log(e.join())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var log = [];
	function check(name) {
		log.push(name);
		return name.length > 3;
	}
	function define(options) {
		log.push(JSON.stringify(options));
	}
	function run(other) {
		var forced = !check("from");
		define({ target: "Array", stat: !0, forced: forced });
		var negative = check("of");
		define({ offset: -1, missing: void 0, kind: typeof 1, forced: negative });
		var read = check("keys");
		define({ flag: !other, forced: read });
	}
	run(1);
	console.log(log.join());
})();

```
