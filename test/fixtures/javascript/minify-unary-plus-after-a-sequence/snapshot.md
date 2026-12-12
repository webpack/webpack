## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] {[26,27] name[29,36] :[36,37] function[38,46] ([47,48] )[48,49] {[50,51] name[54,57] .[57,58] name[58,62] ([62,63] string[63,72|64,71]="convert" )[72,73] ;[73,74] return[77,83] num[84,85] ;[85,86] }[88,89] }[90,91] ;[91,92] function[93,101] name[102,106] ([106,107] name[107,111] )[111,112] {[113,114] name[116,119] .[119,120] name[120,124] ([124,125] name[125,129] )[129,130] ;[130,131] }[132,133] var[134,137] name[138,145] =[146,147] [[148,149] ([151,152] name[152,156] ([156,157] string[157,163|158,162]="left" )[163,164] ,[164,165] num[166,167] )[167,168] +/-[169,170] +/-[171,172] name[172,177] ,[177,178] ([180,181] name[181,185] ([185,186] string[186,193|187,192]="times" )[193,194] ,[194,195] num[196,197] )[197,198] *[199,200] +/-[201,202] name[202,207] ,[207,208] +/-[210,211] name[211,216] +/-[217,218] ([219,220] name[220,224] ([224,225] string[225,232|226,231]="right" )[232,233] ,[233,234] num[235,236] )[236,237] ][238,239] ;[239,240] name[241,248] .[248,249] name[249,252] ([252,253] name[253,260] .[260,261] name[261,265] ([265,266] )[266,267] ,[267,268] name[269,272] .[272,273] name[273,277] ([277,278] )[278,279] )[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,92] kind="var"
    declarations: VariableDeclarator[18,91]
      id: Identifier[18,23] name="value"
      init: ObjectExpression[26,91]
        properties: Property[29,89] kind="init"
          key: Identifier[29,36] name="valueOf"
          value: FunctionExpression[38,89]
            body: BlockStatement[50,89]
              body[0]: ExpressionStatement[54,74]
                expression: CallExpression[54,73]
                  callee: MemberExpression[54,62]
                    object: Identifier[54,57] name="log"
                    property: Identifier[58,62] name="push"
                  arguments: Literal[63,72] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[77,86]
                argument: Literal[84,85] value=5 raw="5"
  body[2]: FunctionDeclaration[93,133]
    id: Identifier[102,106] name="step"
    params: Identifier[107,111] name="name"
    body: BlockStatement[113,133]
      body: ExpressionStatement[116,131]
        expression: CallExpression[116,130]
          callee: MemberExpression[116,124]
            object: Identifier[116,119] name="log"
            property: Identifier[120,124] name="push"
          arguments: Identifier[125,129] name="name"
  body[3]: VariableDeclaration[134,240] kind="var"
    declarations: VariableDeclarator[138,239]
      id: Identifier[138,145] name="results"
      init: ArrayExpression[148,239]
        elements[0]: BinaryExpression[151,177] operator="-"
          left: SequenceExpression[152,167]
            expressions[0]: CallExpression[152,164]
              callee: Identifier[152,156] name="step"
              arguments: Literal[157,163] value="left" raw="\"left\""
            expressions[1]: Literal[166,167] value=0 raw="0"
          right: UnaryExpression[171,177] prefix operator="+"
            argument: Identifier[172,177] name="value"
        elements[1]: BinaryExpression[180,207] operator="*"
          left: SequenceExpression[181,197]
            expressions[0]: CallExpression[181,194]
              callee: Identifier[181,185] name="step"
              arguments: Literal[186,193] value="times" raw="\"times\""
            expressions[1]: Literal[196,197] value=2 raw="2"
          right: UnaryExpression[201,207] prefix operator="+"
            argument: Identifier[202,207] name="value"
        elements[2]: BinaryExpression[210,237] operator="-"
          left: UnaryExpression[210,216] prefix operator="+"
            argument: Identifier[211,216] name="value"
          right: SequenceExpression[220,236]
            expressions[0]: CallExpression[220,233]
              callee: Identifier[220,224] name="step"
              arguments: Literal[225,232] value="right" raw="\"right\""
            expressions[1]: Literal[235,236] value=1 raw="1"
  body[4]: ExpressionStatement[241,281]
    expression: CallExpression[241,280]
      callee: MemberExpression[241,252]
        object: Identifier[241,248] name="console"
        property: Identifier[249,252] name="log"
      arguments[0]: CallExpression[253,267]
        callee: MemberExpression[253,265]
          object: Identifier[253,260] name="results"
          property: Identifier[261,265] name="join"
      arguments[1]: CallExpression[269,279]
        callee: MemberExpression[269,277]
          object: Identifier[269,272] name="log"
          property: Identifier[273,277] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var value =
  {
    valueOf: function() {
      log.push("convert");
      return 5;
    }
  };
function step(name) {
  log.push(name);
}
var results =
  [
    (step("left"), 0) - +value,
    (step("times"), 2) * +value,
    +value - (step("right"), 1)
  ];
console.log(results.join(), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var value={valueOf:function(){log.push("convert");return 5}};function step(name){log.push(name)}var results=[(step("left"),0)-+value,(step("times"),2)*+value,+value-(step("right"),1)];console.log(results.join(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],value={valueOf:function(){return log.push("convert"),5}};function step(name){log.push(name)}var results=[(step("left"),0)-value,(step("times"),2)*value,+value-(step("right"),1)];console.log(results.join(),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[],value={valueOf:function(){return log.push(`convert`),5}};function step(name){log.push(name)}var results=[(step(`left`),0)-value,(step(`times`),2)*value,+value-(step(`right`),1)];console.log(results.join(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var value = {
	valueOf: function () {
		log.push("convert");
		return 5;
	}
};
function step(name) {
	log.push(name);
}
var results = [
	(step("left"), 0) - +value,
	(step("times"), 2) * +value,
	+value - (step("right"), 1)
];
console.log(results.join(), log.join());

```
