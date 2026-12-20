## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] name[14,20] .[20,21] name[21,35] ([35,36] name[36,42] .[42,43] name[43,52] ,[52,53] string[54,65|55,64]="inherited" ,[65,66] {[67,68] name[70,82] :[82,83] true[84,88] ,[88,89] name[91,94] :[94,95] function[96,104] ([105,106] )[106,107] {[108,109] name[112,115] .[115,116] name[116,120] ([120,121] string[121,139|122,138]="inherited getter" )[139,140] ;[140,141] }[143,144] }[145,146] )[146,147] ;[147,148] function[149,157] name[158,162] ([162,163] name[163,168] )[168,169] {[170,171] name[173,176] .[176,177] name[177,181] ([181,182] string[182,188|183,187]="make" )[188,189] ;[189,190] return[192,198] name[199,204] ;[204,205] }[206,207] name[208,212] ([212,213] {[213,214] }[214,215] )[215,216] ?.[216,218] name[218,227] ;[227,228] ([229,230] {[230,231] name[232,233] :[233,234] name[235,239] ([239,240] num[240,241] )[241,242] }[243,244] )[244,245] ?.[245,247] name[247,256] ;[256,257] delete[258,264] name[265,271] .[271,272] name[272,281] .[281,282] name[282,291] ;[291,292] name[293,300] .[300,301] name[301,304] ([304,305] name[305,308] .[308,309] name[309,313] ([313,314] )[314,315] )[315,316] ;[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,148]
    expression: CallExpression[14,147]
      callee: MemberExpression[14,35]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: MemberExpression[36,52]
        object: Identifier[36,42] name="Object"
        property: Identifier[43,52] name="prototype"
      arguments[1]: Literal[54,65] value="inherited" raw="\"inherited\""
      arguments[2]: ObjectExpression[67,146]
        properties[0]: Property[70,88] kind="init"
          key: Identifier[70,82] name="configurable"
          value: Literal[84,88] value=true raw="true"
        properties[1]: Property[91,144] kind="init"
          key: Identifier[91,94] name="get"
          value: FunctionExpression[96,144]
            body: BlockStatement[108,144]
              body: ExpressionStatement[112,141]
                expression: CallExpression[112,140]
                  callee: MemberExpression[112,120]
                    object: Identifier[112,115] name="log"
                    property: Identifier[116,120] name="push"
                  arguments: Literal[121,139] value="inherited getter" raw="\"inherited getter\""
  body[2]: FunctionDeclaration[149,207]
    id: Identifier[158,162] name="make"
    params: Identifier[163,168] name="value"
    body: BlockStatement[170,207]
      body[0]: ExpressionStatement[173,190]
        expression: CallExpression[173,189]
          callee: MemberExpression[173,181]
            object: Identifier[173,176] name="log"
            property: Identifier[177,181] name="push"
          arguments: Literal[182,188] value="make" raw="\"make\""
      body[1]: ReturnStatement[192,205]
        argument: Identifier[199,204] name="value"
  body[3]: ExpressionStatement[208,228]
    expression: ChainExpression[208,227]
      expression: MemberExpression[208,227] optional
        object: CallExpression[208,216]
          callee: Identifier[208,212] name="make"
          arguments: ObjectExpression[213,215]
        property: Identifier[218,227] name="inherited"
  body[4]: ExpressionStatement[229,257]
    expression: ChainExpression[229,256]
      expression: MemberExpression[229,256] optional
        object: ObjectExpression[230,244]
          properties: Property[232,242] kind="init"
            key: Identifier[232,233] name="a"
            value: CallExpression[235,242]
              callee: Identifier[235,239] name="make"
              arguments: Literal[240,241] value=1 raw="1"
        property: Identifier[247,256] name="inherited"
  body[5]: ExpressionStatement[258,292]
    expression: UnaryExpression[258,291] prefix operator="delete"
      argument: MemberExpression[265,291]
        object: MemberExpression[265,281]
          object: Identifier[265,271] name="Object"
          property: Identifier[272,281] name="prototype"
        property: Identifier[282,291] name="inherited"
  body[6]: ExpressionStatement[293,317]
    expression: CallExpression[293,316]
      callee: MemberExpression[293,304]
        object: Identifier[293,300] name="console"
        property: Identifier[301,304] name="log"
      arguments: CallExpression[305,315]
        callee: MemberExpression[305,313]
          object: Identifier[305,308] name="log"
          property: Identifier[309,313] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
Object.defineProperty(
  Object.prototype,
  "inherited",
  {
    configurable: true,
    get: function () {
      log.push("inherited getter");
    },
  }
);
function make(value) {
  log.push("make");
  return value;
}
make({})?.inherited;
({ a: make(1) })?.inherited;
delete Object.prototype.inherited;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];Object.defineProperty(Object.prototype,"inherited",{configurable:true,get:function(){log.push("inherited getter")}});function make(value){log.push("make");return value}make({})?.inherited;({a:make(1)})?.inherited;delete Object.prototype.inherited;console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];Object.defineProperty(Object.prototype,"inherited",{configurable:!0,get:function(){log.push("inherited getter")}});function make(value){return log.push("make"),value}make({})?.inherited,{a:make(1)}.inherited,delete Object.prototype.inherited,console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];Object.defineProperty(Object.prototype,"inherited",{configurable:!0,get:function(){log.push("inherited getter")}});function make(value){return log.push("make"),value}make({})?.inherited,{a:make(1)}.inherited,delete Object.prototype.inherited,console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
Object.defineProperty(Object.prototype, "inherited", {
	configurable: true,
	get: function () {
		log.push("inherited getter");
	}
});
function make(value) {
	log.push("make");
	return value;
}
make({})?.inherited;
({ a: make(1) })?.inherited;
delete Object.prototype.inherited;
console.log(log.join());

```
