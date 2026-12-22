## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,29] )[29,30] {[31,32] name[34,35] :[35,36] {[37,38] if[41,43] ([44,45] false[45,50] )[50,51] break[52,57] name[58,59] ;[59,60] name[63,66] .[66,67] name[67,71] ([71,72] string[72,78|73,77]="dead" ,[78,79] name[80,81] )[81,82] ;[82,83] }[85,86] }[87,88] function[89,97] name[98,102] ([102,103] name[103,104] )[104,105] {[106,107] name[109,112] :[112,113] switch[114,120] ([121,122] name[122,123] )[123,124] {[125,126] case[129,133] num[134,135] :[135,136] name[140,143] .[143,144] name[144,148] ([148,149] string[149,155|150,154]="last" ,[155,156] name[157,158] )[158,159] ;[159,160] break[164,169] name[170,173] ;[173,174] }[176,177] }[178,179] function[180,188] name[189,197] ([197,198] name[198,199] )[199,200] {[201,202] name[204,205] :[205,206] {[207,208] name[211,213] :[213,214] for[215,218] ([219,220] ;[220,221] ;[221,222] )[222,223] {[224,225] for[229,232] ([233,234] ;[234,235] ;[235,236] )[236,237] {[238,239] if[244,246] ([247,248] name[248,249] )[249,250] break[251,256] name[257,259] ;[259,260] name[265,268] .[268,269] name[269,273] ([273,274] string[274,284|275,283]="prefixed" )[284,285] ;[285,286] name[291,292] =[293,294] num[295,296] ;[296,297] }[301,302] }[305,306] if[309,311] ([312,313] false[313,318] )[318,319] break[320,325] name[326,327] ;[327,328] name[331,334] .[334,335] name[335,339] ([339,340] string[340,347|341,346]="after" ,[347,348] name[349,350] )[350,351] ;[351,352] }[354,355] }[356,357] function[358,366] name[367,373] ([373,374] name[374,375] )[375,376] {[377,378] name[380,381] :[381,382] {[383,384] name[387,390] .[390,391] name[391,395] ([395,396] string[396,405|397,404]="break a" )[405,406] ;[406,407] if[410,412] ([413,414] false[414,419] )[419,420] break[421,426] name[427,428] ;[428,429] name[432,435] .[435,436] name[436,440] ([440,441] string[441,449|442,448]="quoted" ,[449,450] name[451,452] )[452,453] ;[453,454] }[456,457] }[458,459] function[460,468] name[469,478] ([478,479] name[479,480] )[480,481] {[482,483] name[485,486] :[486,487] {[488,489] comment[492,503|494,501|492,494]/* if[506,508] ([509,510] false[510,515] )[515,516] break[517,522] name[523,524] ;[524,525] name[528,531] .[531,532] name[532,536] ([536,537] string[537,548|538,547]="commented" ,[548,549] name[550,551] )[551,552] ;[552,553] }[555,556] }[557,558] function[559,567] name[568,572] ([572,573] name[573,574] )[574,575] {[576,577] name[579,580] :[580,581] {[582,583] if[586,588] ([589,590] name[590,591] )[591,592] break[593,598] name[599,600] ;[600,601] name[604,607] .[607,608] name[608,612] ([612,613] string[613,619|614,618]="kept" ,[619,620] name[621,622] )[622,623] ;[623,624] }[626,627] }[628,629] name[630,634] ([634,635] num[635,636] )[636,637] ;[637,638] name[639,643] ([643,644] num[644,645] )[645,646] ;[646,647] name[648,656] ([656,657] num[657,658] )[658,659] ;[659,660] name[661,667] ([667,668] num[668,669] )[669,670] ;[670,671] name[672,681] ([681,682] num[682,683] )[683,684] ;[684,685] name[686,690] ([690,691] num[691,692] )[692,693] ;[693,694] name[695,702] .[702,703] name[703,706] ([706,707] name[707,710] .[710,711] name[711,715] ([715,716] )[716,717] )[717,718] ;[718,719] end=720
```

## parses: tree

```
Program[0,720] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,88]
    id: Identifier[23,27] name="dead"
    params: Identifier[28,29] name="x"
    body: BlockStatement[31,88]
      body: LabeledStatement[34,86]
        label: Identifier[34,35] name="a"
        body: BlockStatement[37,86]
          body[0]: IfStatement[41,60]
            test: Literal[45,50] value=false raw="false"
            consequent: BreakStatement[52,60]
              label: Identifier[58,59] name="a"
          body[1]: ExpressionStatement[63,83]
            expression: CallExpression[63,82]
              callee: MemberExpression[63,71]
                object: Identifier[63,66] name="log"
                property: Identifier[67,71] name="push"
              arguments[0]: Literal[72,78] value="dead" raw="\"dead\""
              arguments[1]: Identifier[80,81] name="x"
  body[2]: FunctionDeclaration[89,179]
    id: Identifier[98,102] name="last"
    params: Identifier[103,104] name="x"
    body: BlockStatement[106,179]
      body: LabeledStatement[109,177]
        label: Identifier[109,112] name="out"
        body: SwitchStatement[114,177]
          discriminant: Identifier[122,123] name="x"
          cases: SwitchCase[129,174]
            test: Literal[134,135] value=1 raw="1"
            consequent[0]: ExpressionStatement[140,160]
              expression: CallExpression[140,159]
                callee: MemberExpression[140,148]
                  object: Identifier[140,143] name="log"
                  property: Identifier[144,148] name="push"
                arguments[0]: Literal[149,155] value="last" raw="\"last\""
                arguments[1]: Identifier[157,158] name="x"
            consequent[1]: BreakStatement[164,174]
              label: Identifier[170,173] name="out"
  body[3]: FunctionDeclaration[180,357]
    id: Identifier[189,197] name="prefixed"
    params: Identifier[198,199] name="x"
    body: BlockStatement[201,357]
      body: LabeledStatement[204,355]
        label: Identifier[204,205] name="a"
        body: BlockStatement[207,355]
          body[0]: LabeledStatement[211,306]
            label: Identifier[211,213] name="ab"
            body: ForStatement[215,306]
              body: BlockStatement[224,306]
                body: ForStatement[229,302]
                  body: BlockStatement[238,302]
                    body[0]: IfStatement[244,260]
                      test: Identifier[248,249] name="x"
                      consequent: BreakStatement[251,260]
                        label: Identifier[257,259] name="ab"
                    body[1]: ExpressionStatement[265,286]
                      expression: CallExpression[265,285]
                        callee: MemberExpression[265,273]
                          object: Identifier[265,268] name="log"
                          property: Identifier[269,273] name="push"
                        arguments: Literal[274,284] value="prefixed" raw="\"prefixed\""
                    body[2]: ExpressionStatement[291,297]
                      expression: AssignmentExpression[291,296] operator="="
                        left: Identifier[291,292] name="x"
                        right: Literal[295,296] value=1 raw="1"
          body[1]: IfStatement[309,328]
            test: Literal[313,318] value=false raw="false"
            consequent: BreakStatement[320,328]
              label: Identifier[326,327] name="a"
          body[2]: ExpressionStatement[331,352]
            expression: CallExpression[331,351]
              callee: MemberExpression[331,339]
                object: Identifier[331,334] name="log"
                property: Identifier[335,339] name="push"
              arguments[0]: Literal[340,347] value="after" raw="\"after\""
              arguments[1]: Identifier[349,350] name="x"
  body[4]: FunctionDeclaration[358,459]
    id: Identifier[367,373] name="quoted"
    params: Identifier[374,375] name="x"
    body: BlockStatement[377,459]
      body: LabeledStatement[380,457]
        label: Identifier[380,381] name="a"
        body: BlockStatement[383,457]
          body[0]: ExpressionStatement[387,407]
            expression: CallExpression[387,406]
              callee: MemberExpression[387,395]
                object: Identifier[387,390] name="log"
                property: Identifier[391,395] name="push"
              arguments: Literal[396,405] value="break a" raw="\"break a\""
          body[1]: IfStatement[410,429]
            test: Literal[414,419] value=false raw="false"
            consequent: BreakStatement[421,429]
              label: Identifier[427,428] name="a"
          body[2]: ExpressionStatement[432,454]
            expression: CallExpression[432,453]
              callee: MemberExpression[432,440]
                object: Identifier[432,435] name="log"
                property: Identifier[436,440] name="push"
              arguments[0]: Literal[441,449] value="quoted" raw="\"quoted\""
              arguments[1]: Identifier[451,452] name="x"
  body[5]: FunctionDeclaration[460,558]
    id: Identifier[469,478] name="commented"
    params: Identifier[479,480] name="x"
    body: BlockStatement[482,558]
      body: LabeledStatement[485,556]
        label: Identifier[485,486] name="a"
        body: BlockStatement[488,556]
          body[0]: IfStatement[506,525]
            test: Literal[510,515] value=false raw="false"
            consequent: BreakStatement[517,525]
              label: Identifier[523,524] name="a"
          body[1]: ExpressionStatement[528,553]
            expression: CallExpression[528,552]
              callee: MemberExpression[528,536]
                object: Identifier[528,531] name="log"
                property: Identifier[532,536] name="push"
              arguments[0]: Literal[537,548] value="commented" raw="\"commented\""
              arguments[1]: Identifier[550,551] name="x"
  body[6]: FunctionDeclaration[559,629]
    id: Identifier[568,572] name="kept"
    params: Identifier[573,574] name="x"
    body: BlockStatement[576,629]
      body: LabeledStatement[579,627]
        label: Identifier[579,580] name="a"
        body: BlockStatement[582,627]
          body[0]: IfStatement[586,601]
            test: Identifier[590,591] name="x"
            consequent: BreakStatement[593,601]
              label: Identifier[599,600] name="a"
          body[1]: ExpressionStatement[604,624]
            expression: CallExpression[604,623]
              callee: MemberExpression[604,612]
                object: Identifier[604,607] name="log"
                property: Identifier[608,612] name="push"
              arguments[0]: Literal[613,619] value="kept" raw="\"kept\""
              arguments[1]: Identifier[621,622] name="x"
  body[7]: ExpressionStatement[630,638]
    expression: CallExpression[630,637]
      callee: Identifier[630,634] name="dead"
      arguments: Literal[635,636] value=1 raw="1"
  body[8]: ExpressionStatement[639,647]
    expression: CallExpression[639,646]
      callee: Identifier[639,643] name="last"
      arguments: Literal[644,645] value=1 raw="1"
  body[9]: ExpressionStatement[648,660]
    expression: CallExpression[648,659]
      callee: Identifier[648,656] name="prefixed"
      arguments: Literal[657,658] value=0 raw="0"
  body[10]: ExpressionStatement[661,671]
    expression: CallExpression[661,670]
      callee: Identifier[661,667] name="quoted"
      arguments: Literal[668,669] value=1 raw="1"
  body[11]: ExpressionStatement[672,685]
    expression: CallExpression[672,684]
      callee: Identifier[672,681] name="commented"
      arguments: Literal[682,683] value=1 raw="1"
  body[12]: ExpressionStatement[686,694]
    expression: CallExpression[686,693]
      callee: Identifier[686,690] name="kept"
      arguments: Literal[691,692] value=0 raw="0"
  body[13]: ExpressionStatement[695,719]
    expression: CallExpression[695,718]
      callee: MemberExpression[695,706]
        object: Identifier[695,702] name="console"
        property: Identifier[703,706] name="log"
      arguments: CallExpression[707,717]
        callee: MemberExpression[707,715]
          object: Identifier[707,710] name="log"
          property: Identifier[711,715] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function dead(x) {
  a: {
    if (false) break a;
    log.push("dead", x);
  }
}
function last(x) {
  out: switch (x) {
    case 1:
    log.push("last", x);
    break out;
  }
}
function prefixed(x) {
  a: {
    ab: for (;;) {
      for (;;) {
        if (x) break ab;
        log.push("prefixed");
        x = 1;
      }
    }
    if (false) break a;
    log.push("after", x);
  }
}
function quoted(x) {
  a: {
    log.push("break a");
    if (false) break a;
    log.push("quoted", x);
  }
}
function commented(x) {
  a: {
    if (false) break a;
    log.push("commented", x);
  }
}
function kept(x) {
  a: {
    if (x) break a;
    log.push("kept", x);
  }
}
dead(1);
last(1);
prefixed(0);
quoted(1);
commented(1);
kept(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function dead(x){a:{if(false)break a;log.push("dead",x)}}function last(x){out:switch(x){case 1:log.push("last",x);break out}}function prefixed(x){a:{ab:for(;;){for(;;){if(x)break ab;log.push("prefixed");x=1}}if(false)break a;log.push("after",x)}}function quoted(x){a:{log.push("break a");if(false)break a;log.push("quoted",x)}}function commented(x){a:{if(false)break a;log.push("commented",x)}}function kept(x){a:{if(x)break a;log.push("kept",x)}}dead(1);last(1);prefixed(0);quoted(1);commented(1);kept(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];log.push("dead",1),log.push("last",1),function(x){ab:for(;;)for(;;){if(x)break ab;log.push("prefixed"),x=1}log.push("after",x)}(0);a:log.push("break a"),log.push("quoted",1);a:{
/*! kept */
if(0)break a;log.push("commented",1)}log.push("kept",0),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function dead(x){log.push("dead",x)}function last(x){x===1&&log.push("last",x)}function prefixed(x){ab:for(;;)for(;;){if(x)break ab;log.push("prefixed"),x=1}log.push("after",x)}function quoted(x){a:log.push("break a"),log.push("quoted",x)}function commented(x){a:{
/*! kept */
if(0)break a;log.push("commented",x)}}function kept(x){x||log.push("kept",x)}dead(1),last(1),prefixed(0),quoted(1),commented(1),kept(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function dead(x) {
	a: {
		if (false) break a;
		log.push("dead", x);
	}
}
function last(x) {
	out: switch (x) {
		case 1:
			log.push("last", x);
			break out;
	}
}
function prefixed(x) {
	a: {
		ab: for (;;) {
			for (;;) {
				if (x) break ab;
				log.push("prefixed");
				x = 1;
			}
		}
		if (false) break a;
		log.push("after", x);
	}
}
function quoted(x) {
	a: {
		log.push("break a");
		if (false) break a;
		log.push("quoted", x);
	}
}
function commented(x) {
	a: {
		/*! kept */
		if (false) break a;
		log.push("commented", x);
	}
}
function kept(x) {
	a: {
		if (x) break a;
		log.push("kept", x);
	}
}
dead(1);
last(1);
prefixed(0);
quoted(1);
commented(1);
kept(0);
console.log(log.join());

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
var e=[];e.push("dead",1),e.push("last",1),function(a){a:for(;;)for(;;){if(a)break a;e.push("prefixed"),a=1}e.push("after",a)}(0),e.push("break a"),e.push("quoted",1);e:{
/*! kept */
if(0)break e;e.push("commented",1)}e.push("kept",0),console.log(e.join());
```
