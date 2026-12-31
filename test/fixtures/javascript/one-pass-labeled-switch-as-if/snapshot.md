## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[33,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="next" )[48,49] ;[49,50] return[52,58] name[59,62] .[62,63] name[63,69] ;[69,70] }[71,72] function[73,81] name[82,88] ([88,89] )[89,90] {[91,92] name[94,95] :[95,96] switch[97,103] ([104,105] name[105,109] ([109,110] )[110,111] )[111,112] {[113,114] case[117,121] num[122,123] :[123,124] name[128,131] .[131,132] name[132,136] ([136,137] string[137,142|138,141]="one" )[142,143] ;[143,144] }[146,147] name[149,152] .[152,153] name[153,157] ([157,158] string[158,166|159,165]="single" )[166,167] ;[167,168] }[169,170] function[171,179] name[180,186] ([186,187] )[187,188] {[189,190] name[192,193] :[193,194] switch[195,201] ([202,203] name[203,207] ([207,208] )[208,209] )[209,210] {[211,212] case[215,219] num[220,221] :[221,222] name[226,229] .[229,230] name[230,234] ([234,235] string[235,242|236,241]="seven" )[242,243] ;[243,244] break[248,253] name[254,255] ;[255,256] default[259,266] :[266,267] name[271,274] .[274,275] name[275,279] ([279,280] string[280,289|281,288]="default" )[289,290] ;[290,291] }[293,294] }[295,296] name[297,303] ([303,304] )[304,305] ;[305,306] name[307,313] ([313,314] )[314,315] ;[315,316] name[317,324] .[324,325] name[325,328] ([328,329] name[329,332] .[332,333] name[333,337] ([337,338] )[338,339] )[339,340] ;[340,341] end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,72]
    id: Identifier[23,27] name="next"
    body: BlockStatement[30,72]
      body[0]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: MemberExpression[33,41]
            object: Identifier[33,36] name="log"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="next" raw="\"next\""
      body[1]: ReturnStatement[52,70]
        argument: MemberExpression[59,69]
          object: Identifier[59,62] name="log"
          property: Identifier[63,69] name="length"
  body[2]: FunctionDeclaration[73,170]
    id: Identifier[82,88] name="single"
    body: BlockStatement[91,170]
      body[0]: LabeledStatement[94,147]
        label: Identifier[94,95] name="A"
        body: SwitchStatement[97,147]
          discriminant: CallExpression[105,111]
            callee: Identifier[105,109] name="next"
          cases: SwitchCase[117,144]
            test: Literal[122,123] value=1 raw="1"
            consequent: ExpressionStatement[128,144]
              expression: CallExpression[128,143]
                callee: MemberExpression[128,136]
                  object: Identifier[128,131] name="log"
                  property: Identifier[132,136] name="push"
                arguments: Literal[137,142] value="one" raw="\"one\""
      body[1]: ExpressionStatement[149,168]
        expression: CallExpression[149,167]
          callee: MemberExpression[149,157]
            object: Identifier[149,152] name="log"
            property: Identifier[153,157] name="push"
          arguments: Literal[158,166] value="single" raw="\"single\""
  body[3]: FunctionDeclaration[171,296]
    id: Identifier[180,186] name="jumped"
    body: BlockStatement[189,296]
      body: LabeledStatement[192,294]
        label: Identifier[192,193] name="C"
        body: SwitchStatement[195,294]
          discriminant: CallExpression[203,209]
            callee: Identifier[203,207] name="next"
          cases[0]: SwitchCase[215,256]
            test: Literal[220,221] value=7 raw="7"
            consequent[0]: ExpressionStatement[226,244]
              expression: CallExpression[226,243]
                callee: MemberExpression[226,234]
                  object: Identifier[226,229] name="log"
                  property: Identifier[230,234] name="push"
                arguments: Literal[235,242] value="seven" raw="\"seven\""
            consequent[1]: BreakStatement[248,256]
              label: Identifier[254,255] name="C"
          cases[1]: SwitchCase[259,291]
            consequent: ExpressionStatement[271,291]
              expression: CallExpression[271,290]
                callee: MemberExpression[271,279]
                  object: Identifier[271,274] name="log"
                  property: Identifier[275,279] name="push"
                arguments: Literal[280,289] value="default" raw="\"default\""
  body[4]: ExpressionStatement[297,306]
    expression: CallExpression[297,305]
      callee: Identifier[297,303] name="single"
  body[5]: ExpressionStatement[307,316]
    expression: CallExpression[307,315]
      callee: Identifier[307,313] name="jumped"
  body[6]: ExpressionStatement[317,341]
    expression: CallExpression[317,340]
      callee: MemberExpression[317,328]
        object: Identifier[317,324] name="console"
        property: Identifier[325,328] name="log"
      arguments: CallExpression[329,339]
        callee: MemberExpression[329,337]
          object: Identifier[329,332] name="log"
          property: Identifier[333,337] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function next() {
  log.push("next");
  return log.length;
}
function single() {
  A: switch (next()) {
    case 1:
      log.push("one");
  }
  log.push("single");
}
function jumped() {
  C: switch (next()) {
    case 7:
      log.push("seven");
      break C;
    default:
      log.push("default");
  }
}
single();
jumped();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function next(){log.push("next");return log.length}function single(){A:switch(next()){case 1:log.push("one")}log.push("single")}function jumped(){C:switch(next()){case 7:log.push("seven");break C;default:log.push("default")}}single();jumped();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function next(){return log.push("next"),log.length}function single(){next()===1&&log.push("one"),log.push("single")}function jumped(){next()===7?log.push("seven"):log.push("default")}single(),jumped(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function next(){return log.push("next"),log.length}function single(){next()===1&&log.push("one"),log.push("single")}function jumped(){next()===7?log.push("seven"):log.push("default")}single(),jumped(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function next() {
	log.push("next");
	return log.length;
}
function single() {
	A: switch (next()) {
		case 1:
			log.push("one");
	}
	log.push("single");
}
function jumped() {
	C: switch (next()) {
		case 7:
			log.push("seven");
			break C;
		default:
			log.push("default");
	}
}
single();
jumped();
console.log(log.join());

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
var e=[];function n(){return e.push("next"),e.length}n()===1&&e.push("one"),e.push("single"),n()===7?e.push("seven"):e.push("default"),console.log(e.join());
```
