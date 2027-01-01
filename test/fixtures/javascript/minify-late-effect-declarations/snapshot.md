## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,126|79,126|77,79]// var[127,130] name[131,134] =[135,136] [[137,138] ][138,139] ;[139,140] function[141,149] name[150,153] ([153,154] name[154,158] )[158,159] {[160,161] name[163,166] .[166,167] name[167,171] ([171,172] name[172,176] )[176,177] ;[177,178] return[180,186] name[187,191] ;[191,192] }[193,194] function[195,203] name[204,210] ([210,211] )[211,212] {[213,214] var[216,219] name[220,225] =[226,227] name[228,231] ([231,232] string[232,240|233,239]="unread" )[240,241] ;[241,242] name[244,247] .[247,248] name[248,252] ([252,253] string[253,260|254,259]="after" )[260,261] ;[261,262] }[263,264] function[265,273] name[274,280] ([280,281] )[281,282] {[283,284] for[286,289] ([290,291] name[291,294] name[295,300] =[301,302] num[303,304] ;[304,305] name[306,311] </>/<=/>=[312,313] num[314,315] ;[315,316] name[317,322] ++/--[322,324] )[324,325] {[326,327] if[330,332] ([333,334] typeof[334,340] name[341,348] ==/!=/===/!==[349,352] string[353,363|354,362]="function" )[363,364] break[365,370] ;[370,371] }[373,374] return[376,382] string[383,391|384,390]="looped" ;[391,392] }[393,394] name[395,401] ([401,402] )[402,403] ;[403,404] name[405,412] .[412,413] name[413,416] ([416,417] name[417,423] ([423,424] )[424,425] ,[425,426] name[427,430] .[430,431] name[431,435] ([435,436] )[436,437] )[437,438] ;[438,439] end=440
```

## parses: tree

```
Program[0,440] sourceType="module"
  body[0]: VariableDeclaration[127,140] kind="var"
    declarations: VariableDeclarator[131,139]
      id: Identifier[131,134] name="log"
      init: ArrayExpression[137,139]
  body[1]: FunctionDeclaration[141,194]
    id: Identifier[150,153] name="run"
    params: Identifier[154,158] name="name"
    body: BlockStatement[160,194]
      body[0]: ExpressionStatement[163,178]
        expression: CallExpression[163,177]
          callee: MemberExpression[163,171]
            object: Identifier[163,166] name="log"
            property: Identifier[167,171] name="push"
          arguments: Identifier[172,176] name="name"
      body[1]: ReturnStatement[180,192]
        argument: Identifier[187,191] name="name"
  body[2]: FunctionDeclaration[195,264]
    id: Identifier[204,210] name="unread"
    body: BlockStatement[213,264]
      body[0]: VariableDeclaration[216,242] kind="var"
        declarations: VariableDeclarator[220,241]
          id: Identifier[220,225] name="value"
          init: CallExpression[228,241]
            callee: Identifier[228,231] name="run"
            arguments: Literal[232,240] value="unread" raw="\"unread\""
      body[1]: ExpressionStatement[244,262]
        expression: CallExpression[244,261]
          callee: MemberExpression[244,252]
            object: Identifier[244,247] name="log"
            property: Identifier[248,252] name="push"
          arguments: Literal[253,260] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[265,394]
    id: Identifier[274,280] name="looped"
    body: BlockStatement[283,394]
      body[0]: ForStatement[286,374]
        init: VariableDeclaration[291,304] kind="let"
          declarations: VariableDeclarator[295,304]
            id: Identifier[295,300] name="index"
            init: Literal[303,304] value=0 raw="0"
        test: BinaryExpression[306,315] operator="<"
          left: Identifier[306,311] name="index"
          right: Literal[314,315] value=1 raw="1"
        update: UpdateExpression[317,324] operator="++"
          argument: Identifier[317,322] name="index"
        body: BlockStatement[326,374]
          body: IfStatement[330,371]
            test: BinaryExpression[334,363] operator="==="
              left: UnaryExpression[334,348] prefix operator="typeof"
                argument: Identifier[341,348] name="outside"
              right: Literal[353,363] value="function" raw="\"function\""
            consequent: BreakStatement[365,371]
      body[1]: ReturnStatement[376,392]
        argument: Literal[383,391] value="looped" raw="\"looped\""
  body[4]: ExpressionStatement[395,404]
    expression: CallExpression[395,403]
      callee: Identifier[395,401] name="unread"
  body[5]: ExpressionStatement[405,439]
    expression: CallExpression[405,438]
      callee: MemberExpression[405,416]
        object: Identifier[405,412] name="console"
        property: Identifier[413,416] name="log"
      arguments[0]: CallExpression[417,425]
        callee: Identifier[417,423] name="looped"
      arguments[1]: CallExpression[427,437]
        callee: MemberExpression[427,435]
          object: Identifier[427,430] name="log"
          property: Identifier[431,435] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(name) {
  log.push(name);
  return name;
}
function unread() {
  var value = run("unread");
  log.push("after");
}
function looped() {
  for (let index = 0; index < 1; index++) {
    if (typeof outside === "function") break;
  }
  return "looped";
}
unread();
console.log(looped(), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(name){log.push(name);return name}function unread(){var value=run("unread");log.push("after")}function looped(){for(let index=0;index<1;index++){if(typeof outside==="function")break}return"looped"}unread();console.log(looped(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(name){return log.push(name),name}function unread(){run("unread"),log.push("after")}function looped(){for(let index=0;index<1&&"function"!=typeof outside;index++);return"looped"}unread();console.log(looped(),log.join());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
var log=[];function run(name){return log.push(name),name}function unread(){run("unread"),log.push("after")}function looped(){for(let index=0;index<1&&"function"!=typeof outside;index++);return"looped"}unread();console.log(looped(),log.join());
```

## prints {"mode":"minify","compress":{"keepClassnames":true,"keepFnames":true},"mangle":false}: code

```
var log=[];function run(name){return log.push(name),name}function unread(){run("unread"),log.push("after")}function looped(){for(let index=0;index<1&&"function"!=typeof outside;index++);return"looped"}unread();console.log(looped(),log.join());
```

## prints {"mode":"copy"}: code

```
// A declaration nothing reads runs its value alone, and a statement running
// nothing goes, but where `side_effects` is off.
var log = [];
function run(name) {
	log.push(name);
	return name;
}
function unread() {
	var value = run("unread");
	log.push("after");
}
function looped() {
	for (let index = 0; index < 1; index++) {
		if (typeof outside === "function") break;
	}
	return "looped";
}
unread();
console.log(looped(), log.join());

```
