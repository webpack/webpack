## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] name[72,76] ([76,77] string[77,84|78,83]="first" )[84,85] ,[85,86] ([88,89] function[89,97] ([98,99] name[99,104] ,[104,105] name[106,113] )[113,114] {[115,116] return[119,125] name[126,131] ||[132,134] name[135,139] ([139,140] string[140,149|141,148]="dropped" )[149,150] ,[150,151] name[152,159] ;[159,160] }[162,163] )[163,164] ([164,165] num[165,166] )[166,167] ;[167,168] name[169,173] ([173,174] string[174,182|175,181]="second" )[182,183] ,[183,184] ([186,187] function[187,195] ([196,197] name[197,202] )[202,203] {[204,205] return[208,214] void[215,219] ([220,221] name[221,226] ||[227,229] name[230,234] ([234,235] string[235,244|236,243]="dropped" )[244,245] )[245,246] ;[246,247] }[249,250] )[250,251] ([251,252] num[252,253] )[253,254] ;[254,255] name[256,260] ([260,261] string[261,268|262,267]="third" )[268,269] ,[269,270] !/~[272,273] ([273,274] function[274,282] ([283,284] name[284,289] ,[289,290] name[291,298] )[298,299] {[300,301] return[304,310] name[311,316] ?[317,318] num[319,320] :[321,322] name[323,327] ([327,328] string[328,337|329,336]="dropped" )[337,338] ,[338,339] name[340,347] ;[347,348] }[350,351] )[351,352] ([352,353] num[353,354] )[354,355] ;[355,356] var[357,360] name[361,365] =[366,367] ([369,370] name[370,374] ([374,375] string[375,383|376,382]="fourth" )[383,384] ,[384,385] ([387,388] function[388,396] ([397,398] name[398,403] ,[403,404] name[405,412] )[412,413] {[414,415] return[418,424] name[425,430] ||[431,433] name[434,438] ([438,439] string[439,448|440,447]="dropped" )[448,449] ,[449,450] name[451,458] ;[458,459] }[461,462] )[462,463] ([463,464] num[464,465] )[465,466] ,[466,467] name[469,473] ([473,474] string[474,481|475,480]="value" )[481,482] )[482,483] ;[483,484] name[485,489] ([489,490] name[490,494] )[494,495] &&[496,498] ([500,501] function[501,509] ([510,511] name[511,516] ,[516,517] name[518,525] )[525,526] {[527,528] return[531,537] name[538,543] ||[544,546] name[547,551] ([551,552] string[552,561|553,560]="dropped" )[561,562] ,[562,563] name[564,571] ;[571,572] }[574,575] )[575,576] ([576,577] num[577,578] )[578,579] ;[579,580] name[581,588] .[588,589] name[589,592] ([592,593] name[593,597] ,[597,598] name[599,602] .[602,603] name[603,607] ([607,608] )[608,609] )[609,610] ;[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: ExpressionStatement[72,168]
    expression: SequenceExpression[72,167]
      expressions[0]: CallExpression[72,85]
        callee: Identifier[72,76] name="note"
        arguments: Literal[77,84] value="first" raw="\"first\""
      expressions[1]: CallExpression[88,167]
        callee: FunctionExpression[89,163]
          params[0]: Identifier[99,104] name="value"
          params[1]: Identifier[106,113] name="missing"
          body: BlockStatement[115,163]
            body: ReturnStatement[119,160]
              argument: SequenceExpression[126,159]
                expressions[0]: LogicalExpression[126,150] operator="||"
                  left: Identifier[126,131] name="value"
                  right: CallExpression[135,150]
                    callee: Identifier[135,139] name="note"
                    arguments: Literal[140,149] value="dropped" raw="\"dropped\""
                expressions[1]: Identifier[152,159] name="missing"
        arguments: Literal[165,166] value=1 raw="1"
  body[3]: ExpressionStatement[169,255]
    expression: SequenceExpression[169,254]
      expressions[0]: CallExpression[169,183]
        callee: Identifier[169,173] name="note"
        arguments: Literal[174,182] value="second" raw="\"second\""
      expressions[1]: CallExpression[186,254]
        callee: FunctionExpression[187,250]
          params: Identifier[197,202] name="value"
          body: BlockStatement[204,250]
            body: ReturnStatement[208,247]
              argument: UnaryExpression[215,246] prefix operator="void"
                argument: LogicalExpression[221,245] operator="||"
                  left: Identifier[221,226] name="value"
                  right: CallExpression[230,245]
                    callee: Identifier[230,234] name="note"
                    arguments: Literal[235,244] value="dropped" raw="\"dropped\""
        arguments: Literal[252,253] value=1 raw="1"
  body[4]: ExpressionStatement[256,356]
    expression: SequenceExpression[256,355]
      expressions[0]: CallExpression[256,269]
        callee: Identifier[256,260] name="note"
        arguments: Literal[261,268] value="third" raw="\"third\""
      expressions[1]: UnaryExpression[272,355] prefix operator="!"
        argument: CallExpression[273,355]
          callee: FunctionExpression[274,351]
            params[0]: Identifier[284,289] name="value"
            params[1]: Identifier[291,298] name="missing"
            body: BlockStatement[300,351]
              body: ReturnStatement[304,348]
                argument: SequenceExpression[311,347]
                  expressions[0]: ConditionalExpression[311,338]
                    test: Identifier[311,316] name="value"
                    consequent: Literal[319,320] value=1 raw="1"
                    alternate: CallExpression[323,338]
                      callee: Identifier[323,327] name="note"
                      arguments: Literal[328,337] value="dropped" raw="\"dropped\""
                  expressions[1]: Identifier[340,347] name="missing"
          arguments: Literal[353,354] value=1 raw="1"
  body[5]: VariableDeclaration[357,484] kind="var"
    declarations: VariableDeclarator[361,483]
      id: Identifier[361,365] name="held"
      init: SequenceExpression[370,482]
        expressions[0]: CallExpression[370,384]
          callee: Identifier[370,374] name="note"
          arguments: Literal[375,383] value="fourth" raw="\"fourth\""
        expressions[1]: CallExpression[387,466]
          callee: FunctionExpression[388,462]
            params[0]: Identifier[398,403] name="value"
            params[1]: Identifier[405,412] name="missing"
            body: BlockStatement[414,462]
              body: ReturnStatement[418,459]
                argument: SequenceExpression[425,458]
                  expressions[0]: LogicalExpression[425,449] operator="||"
                    left: Identifier[425,430] name="value"
                    right: CallExpression[434,449]
                      callee: Identifier[434,438] name="note"
                      arguments: Literal[439,448] value="dropped" raw="\"dropped\""
                  expressions[1]: Identifier[451,458] name="missing"
          arguments: Literal[464,465] value=1 raw="1"
        expressions[2]: CallExpression[469,482]
          callee: Identifier[469,473] name="note"
          arguments: Literal[474,481] value="value" raw="\"value\""
  body[6]: ExpressionStatement[485,580]
    expression: LogicalExpression[485,579] operator="&&"
      left: CallExpression[485,495]
        callee: Identifier[485,489] name="note"
        arguments: Identifier[490,494] name="held"
      right: CallExpression[500,579]
        callee: FunctionExpression[501,575]
          params[0]: Identifier[511,516] name="value"
          params[1]: Identifier[518,525] name="missing"
          body: BlockStatement[527,575]
            body: ReturnStatement[531,572]
              argument: SequenceExpression[538,571]
                expressions[0]: LogicalExpression[538,562] operator="||"
                  left: Identifier[538,543] name="value"
                  right: CallExpression[547,562]
                    callee: Identifier[547,551] name="note"
                    arguments: Literal[552,561] value="dropped" raw="\"dropped\""
                expressions[1]: Identifier[564,571] name="missing"
        arguments: Literal[577,578] value=1 raw="1"
  body[7]: ExpressionStatement[581,611]
    expression: CallExpression[581,610]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments[0]: Identifier[593,597] name="held"
      arguments[1]: CallExpression[599,609]
        callee: MemberExpression[599,607]
          object: Identifier[599,602] name="log"
          property: Identifier[603,607] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
note("first"),
function (value, missing) {
  return value || note("dropped"), missing;
}(1);
note("second"),
function (value) {
  return void (value || note("dropped"));
}(1);
note("third"),
!function (value, missing) {
  return value ? 1 : note("dropped"), missing;
}(1);
var held =
  (
    note("fourth"),
    function (value, missing) {
      return value || note("dropped"), missing;
    }(1),
    note("value")
  );
note(held) &&
  function (value, missing) {
    return value || note("dropped"), missing;
  }(1);
console.log(held, log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}note("first"),function(value,missing){return value||note("dropped"),missing}(1);note("second"),function(value){return void(value||note("dropped"))}(1);note("third"),!function(value,missing){return value?1:note("dropped"),missing}(1);var held=(note("fourth"),function(value,missing){return value||note("dropped"),missing}(1),note("value"));note(held)&&function(value,missing){return value||note("dropped"),missing}(1);console.log(held,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(e){return log.push(e),e}note("first"),note("second"),note("third");var held=(note("fourth"),note("value"));note(held)&&0,console.log(held,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}note("first"),note("second"),note("third");var held=(note("fourth"),note("value"));note(held)&&0,console.log(held,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
note("first"),
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1);
note("second"),
	(function (value) {
		return void (value || note("dropped"));
	})(1);
note("third"),
	!(function (value, missing) {
		return value ? 1 : note("dropped"), missing;
	})(1);
var held =
	(note("fourth"),
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1),
	note("value"));
note(held) &&
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1);
console.log(held, log.join());

```
