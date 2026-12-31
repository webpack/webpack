## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] name[25,32] .[32,33] name[33,36] ([36,37] name[37,41] )[41,42] ;[42,43] return[45,51] name[52,56] ;[56,57] }[58,59] function[60,68] name[69,74] ([74,75] )[75,76] {[77,78] this[80,84] .[84,85] name[85,89] =[90,91] string[92,99|93,98]="plain" ;[99,100] }[101,102] function[103,111] name[112,117] ([117,118] name[118,123] )[123,124] {[125,126] this[128,132] .[132,133] name[133,138] =[139,140] name[141,146] ;[146,147] }[148,149] function[150,158] name[159,165] ([165,166] )[166,167] {[168,169] this[171,175] .[175,176] name[176,181] =[182,183] name[184,193] .[193,194] name[194,200] ;[200,201] }[202,203] function[204,212] name[213,218] ([218,219] name[219,228] )[228,229] {[230,231] return[233,239] [[240,241] new[244,247] name[248,253] ([253,254] num[254,255] ,[255,256] name[257,266] ?[267,268] name[269,275] ([275,276] string[276,282|277,281]="then" )[282,283] :[284,285] num[286,287] ,[287,288] num[289,290] )[290,291] .[291,292] name[292,296] ,[296,297] new[300,303] name[304,309] ([309,310] name[310,319] ?[320,321] num[322,323] :[324,325] name[326,332] ([332,333] string[333,339|334,338]="else" )[339,340] )[340,341] .[341,342] name[342,346] ,[346,347] new[350,353] name[354,359] ([359,360] name[360,369] ?[370,371] name[372,378] ([378,379] string[379,390|380,389]="both then" )[390,391] :[392,393] name[394,400] ([400,401] string[401,412|402,411]="both else" )[412,413] )[413,414] .[414,415] name[415,419] ,[419,420] new[423,426] name[427,432] ([432,433] name[433,442] ?[443,444] name[445,451] ([451,452] string[452,458|453,457]="read" )[458,459] :[460,461] num[462,463] )[463,464] .[464,465] name[465,470] ,[470,471] new[474,477] name[478,484] ([484,485] name[485,494] ?[495,496] name[497,503] ([503,504] string[504,513|505,512]="counted" )[513,514] :[515,516] num[517,518] )[518,519] .[519,520] name[520,525] ][527,528] ;[528,529] }[530,531] name[532,539] .[539,540] name[540,543] ([543,544] name[544,549] ([549,550] true[550,554] )[554,555] ,[555,556] name[557,562] ([562,563] false[563,568] )[568,569] )[569,570] ;[570,571] end=572
```

## parses: tree

```
Program[0,572] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,15] name="effect"
    params: Identifier[16,20] name="name"
    body: BlockStatement[22,59]
      body[0]: ExpressionStatement[25,43]
        expression: CallExpression[25,42]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: Identifier[37,41] name="name"
      body[1]: ReturnStatement[45,57]
        argument: Identifier[52,56] name="name"
  body[1]: FunctionDeclaration[60,102]
    id: Identifier[69,74] name="Plain"
    body: BlockStatement[77,102]
      body: ExpressionStatement[80,100]
        expression: AssignmentExpression[80,99] operator="="
          left: MemberExpression[80,89]
            object: ThisExpression[80,84]
            property: Identifier[85,89] name="kind"
          right: Literal[92,99] value="plain" raw="\"plain\""
  body[2]: FunctionDeclaration[103,149]
    id: Identifier[112,117] name="Reads"
    params: Identifier[118,123] name="value"
    body: BlockStatement[125,149]
      body: ExpressionStatement[128,147]
        expression: AssignmentExpression[128,146] operator="="
          left: MemberExpression[128,138]
            object: ThisExpression[128,132]
            property: Identifier[133,138] name="value"
          right: Identifier[141,146] name="value"
  body[3]: FunctionDeclaration[150,203]
    id: Identifier[159,165] name="Counts"
    body: BlockStatement[168,203]
      body: ExpressionStatement[171,201]
        expression: AssignmentExpression[171,200] operator="="
          left: MemberExpression[171,181]
            object: ThisExpression[171,175]
            property: Identifier[176,181] name="count"
          right: MemberExpression[184,200]
            object: Identifier[184,193] name="arguments"
            property: Identifier[194,200] name="length"
  body[4]: FunctionDeclaration[204,531]
    id: Identifier[213,218] name="build"
    params: Identifier[219,228] name="condition"
    body: BlockStatement[230,531]
      body: ReturnStatement[233,529]
        argument: ArrayExpression[240,528]
          elements[0]: MemberExpression[244,296]
            object: NewExpression[244,291]
              callee: Identifier[248,253] name="Plain"
              arguments[0]: Literal[254,255] value=1 raw="1"
              arguments[1]: ConditionalExpression[257,287]
                test: Identifier[257,266] name="condition"
                consequent: CallExpression[269,283]
                  callee: Identifier[269,275] name="effect"
                  arguments: Literal[276,282] value="then" raw="\"then\""
                alternate: Literal[286,287] value=2 raw="2"
              arguments[2]: Literal[289,290] value=3 raw="3"
            property: Identifier[292,296] name="kind"
          elements[1]: MemberExpression[300,346]
            object: NewExpression[300,341]
              callee: Identifier[304,309] name="Plain"
              arguments: ConditionalExpression[310,340]
                test: Identifier[310,319] name="condition"
                consequent: Literal[322,323] value=1 raw="1"
                alternate: CallExpression[326,340]
                  callee: Identifier[326,332] name="effect"
                  arguments: Literal[333,339] value="else" raw="\"else\""
            property: Identifier[342,346] name="kind"
          elements[2]: MemberExpression[350,419]
            object: NewExpression[350,414]
              callee: Identifier[354,359] name="Plain"
              arguments: ConditionalExpression[360,413]
                test: Identifier[360,369] name="condition"
                consequent: CallExpression[372,391]
                  callee: Identifier[372,378] name="effect"
                  arguments: Literal[379,390] value="both then" raw="\"both then\""
                alternate: CallExpression[394,413]
                  callee: Identifier[394,400] name="effect"
                  arguments: Literal[401,412] value="both else" raw="\"both else\""
            property: Identifier[415,419] name="kind"
          elements[3]: MemberExpression[423,470]
            object: NewExpression[423,464]
              callee: Identifier[427,432] name="Reads"
              arguments: ConditionalExpression[433,463]
                test: Identifier[433,442] name="condition"
                consequent: CallExpression[445,459]
                  callee: Identifier[445,451] name="effect"
                  arguments: Literal[452,458] value="read" raw="\"read\""
                alternate: Literal[462,463] value=2 raw="2"
            property: Identifier[465,470] name="value"
          elements[4]: MemberExpression[474,525]
            object: NewExpression[474,519]
              callee: Identifier[478,484] name="Counts"
              arguments: ConditionalExpression[485,518]
                test: Identifier[485,494] name="condition"
                consequent: CallExpression[497,514]
                  callee: Identifier[497,503] name="effect"
                  arguments: Literal[504,513] value="counted" raw="\"counted\""
                alternate: Literal[517,518] value=2 raw="2"
            property: Identifier[520,525] name="count"
  body[5]: ExpressionStatement[532,571]
    expression: CallExpression[532,570]
      callee: MemberExpression[532,543]
        object: Identifier[532,539] name="console"
        property: Identifier[540,543] name="log"
      arguments[0]: CallExpression[544,555]
        callee: Identifier[544,549] name="build"
        arguments: Literal[550,554] value=true raw="true"
      arguments[1]: CallExpression[557,569]
        callee: Identifier[557,562] name="build"
        arguments: Literal[563,568] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function effect(name) {
  console.log(name);
  return name;
}
function Plain() {
  this.kind = "plain";
}
function Reads(value) {
  this.value = value;
}
function Counts() {
  this.count = arguments.length;
}
function build(condition) {
  return [
    new Plain(1, condition ? effect("then") : 2, 3).kind,
    new Plain(condition ? 1 : effect("else")).kind,
    new Plain(condition ? effect("both then") : effect("both else")).kind,
    new Reads(condition ? effect("read") : 2).value,
    new Counts(condition ? effect("counted") : 2).count
  ];
}
console.log(build(true), build(false));
```

## prints {"mode":"minify"}: code

```
function effect(name){console.log(name);return name}function Plain(){this.kind="plain"}function Reads(value){this.value=value}function Counts(){this.count=arguments.length}function build(condition){return[new Plain(1,condition?effect("then"):2,3).kind,new Plain(condition?1:effect("else")).kind,new Plain(condition?effect("both then"):effect("both else")).kind,new Reads(condition?effect("read"):2).value,new Counts(condition?effect("counted"):2).count]}console.log(build(true),build(false));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function effect(name){return console.log(name),name}function Plain(){this.kind="plain"}function Reads(value){this.value=value}function Counts(){this.count=arguments.length}function build(condition){return[new Plain(1,condition?effect("then"):2,3).kind,new Plain(condition?1:effect("else")).kind,new Plain(effect(condition?"both then":"both else")).kind,new Reads(condition?effect("read"):2).value,new Counts(condition?effect("counted"):2).count]}console.log(build(!0),build(!1));
```

## prints {"mode":"copy"}: code

```
function effect(name) {
	console.log(name);
	return name;
}
function Plain() {
	this.kind = "plain";
}
function Reads(value) {
	this.value = value;
}
function Counts() {
	this.count = arguments.length;
}
function build(condition) {
	return [
		new Plain(1, condition ? effect("then") : 2, 3).kind,
		new Plain(condition ? 1 : effect("else")).kind,
		new Plain(condition ? effect("both then") : effect("both else")).kind,
		new Reads(condition ? effect("read") : 2).value,
		new Counts(condition ? effect("counted") : 2).count
	];
}
console.log(build(true), build(false));

```
