## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[18,25] .[25,26] name[26,29] ([29,30] string[30,35|31,34]="foo" )[35,36] ;[36,37] return[39,45] num[46,47] ;[47,48] }[49,50] function[51,59] name[60,63] ([63,64] )[64,65] {[66,67] name[69,76] .[76,77] name[77,80] ([80,81] string[81,86|82,85]="bar" )[86,87] ;[87,88] return[90,96] num[97,98] ;[98,99] }[100,101] var[102,105] name[106,109] =[110,111] {[112,113] name[115,119] :[119,120] ([121,122] ([122,123] )[123,124] =>[125,127] ([128,129] name[129,132] ([132,133] )[133,134] ,[134,135] name[136,139] ([139,140] )[140,141] )[141,142] )[142,143] ?.[143,145] ([145,146] )[146,147] ,[147,148] name[150,154] :[154,155] ([156,157] ([157,158] )[158,159] =>[160,162] null[163,167] )[167,168] ?.[168,170] ([170,171] )[171,172] ,[172,173] name[175,179] :[179,180] ([181,182] ([182,183] )[183,184] =>[185,187] ([188,189] num[189,190] ,[190,191] num[192,193] )[193,194] )[194,195] ?.[195,197] ([197,198] )[198,199] }[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,218] .[218,219] name[219,223] ,[223,224] name[225,228] .[228,229] name[229,233] ,[233,234] name[235,238] .[238,239] name[239,243] )[243,244] ;[244,245] var[246,249] name[250,251] ;[251,252] name[253,254] =[255,256] ([257,258] function[258,266] ([267,268] )[268,269] {[270,271] return[273,279] string[280,287|281,286]="value" ;[287,288] }[289,290] )[290,291] ?.[291,293] ([293,294] )[294,295] ;[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,310] ,[310,311] [[312,313] ([313,314] ([314,315] )[315,316] =>[317,319] string[320,329|321,328]="element" )[329,330] ?.[330,332] ([332,333] )[333,334] ][334,335] [[335,336] num[336,337] ][337,338] )[338,339] ;[339,340] end=341
```

## parses: tree

```
Program[0,341] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,50]
      body[0]: ExpressionStatement[18,37]
        expression: CallExpression[18,36]
          callee: MemberExpression[18,29]
            object: Identifier[18,25] name="console"
            property: Identifier[26,29] name="log"
          arguments: Literal[30,35] value="foo" raw="\"foo\""
      body[1]: ReturnStatement[39,48]
        argument: Literal[46,47] value=1 raw="1"
  body[1]: FunctionDeclaration[51,101]
    id: Identifier[60,63] name="bar"
    body: BlockStatement[66,101]
      body[0]: ExpressionStatement[69,88]
        expression: CallExpression[69,87]
          callee: MemberExpression[69,80]
            object: Identifier[69,76] name="console"
            property: Identifier[77,80] name="log"
          arguments: Literal[81,86] value="bar" raw="\"bar\""
      body[1]: ReturnStatement[90,99]
        argument: Literal[97,98] value=2 raw="2"
  body[2]: VariableDeclaration[102,202] kind="var"
    declarations: VariableDeclarator[106,201]
      id: Identifier[106,109] name="obj"
      init: ObjectExpression[112,201]
        properties[0]: Property[115,147] kind="init"
          key: Identifier[115,119] name="prop"
          value: ChainExpression[121,147]
            expression: CallExpression[121,147] optional
              callee: ArrowFunctionExpression[122,142] expression
                body: SequenceExpression[129,141]
                  expressions[0]: CallExpression[129,134]
                    callee: Identifier[129,132] name="foo"
                  expressions[1]: CallExpression[136,141]
                    callee: Identifier[136,139] name="bar"
        properties[1]: Property[150,172] kind="init"
          key: Identifier[150,154] name="none"
          value: ChainExpression[156,172]
            expression: CallExpression[156,172] optional
              callee: ArrowFunctionExpression[157,167] expression
                body: Literal[163,167] raw="null"
        properties[2]: Property[175,199] kind="init"
          key: Identifier[175,179] name="pair"
          value: ChainExpression[181,199]
            expression: CallExpression[181,199] optional
              callee: ArrowFunctionExpression[182,194] expression
                body: SequenceExpression[189,193]
                  expressions[0]: Literal[189,190] value=1 raw="1"
                  expressions[1]: Literal[192,193] value=2 raw="2"
  body[3]: ExpressionStatement[203,245]
    expression: CallExpression[203,244]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: MemberExpression[215,223]
        object: Identifier[215,218] name="obj"
        property: Identifier[219,223] name="prop"
      arguments[1]: MemberExpression[225,233]
        object: Identifier[225,228] name="obj"
        property: Identifier[229,233] name="none"
      arguments[2]: MemberExpression[235,243]
        object: Identifier[235,238] name="obj"
        property: Identifier[239,243] name="pair"
  body[4]: VariableDeclaration[246,252] kind="var"
    declarations: VariableDeclarator[250,251]
      id: Identifier[250,251] name="x"
  body[5]: ExpressionStatement[253,296]
    expression: AssignmentExpression[253,295] operator="="
      left: Identifier[253,254] name="x"
      right: ChainExpression[257,295]
        expression: CallExpression[257,295] optional
          callee: FunctionExpression[258,290]
            body: BlockStatement[270,290]
              body: ReturnStatement[273,288]
                argument: Literal[280,287] value="value" raw="\"value\""
  body[6]: ExpressionStatement[297,340]
    expression: CallExpression[297,339]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments[0]: Identifier[309,310] name="x"
      arguments[1]: MemberExpression[312,338] computed
        object: ArrayExpression[312,335]
          elements: ChainExpression[313,334]
            expression: CallExpression[313,334] optional
              callee: ArrowFunctionExpression[314,329] expression
                body: Literal[320,329] value="element" raw="\"element\""
        property: Literal[336,337] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  console.log("foo");
  return 1;
}
function bar() {
  console.log("bar");
  return 2;
}
var obj =
  {
    prop: (() => (foo(), bar()))?.(),
    none: (() => null)?.(),
    pair: (() => (1, 2))?.()
  };
console.log(obj.prop, obj.none, obj.pair);
var x;
x =
  function() {
    return "value";
  }?.();
console.log(x, [(() => "element")?.()][0]);
```

## prints {"mode":"minify"}: code

```
function foo(){console.log("foo");return 1}function bar(){console.log("bar");return 2}var obj={prop:(()=>(foo(),bar()))?.(),none:(()=>null)?.(),pair:(()=>(1,2))?.()};console.log(obj.prop,obj.none,obj.pair);var x;x=function(){return"value"}?.();console.log(x,[(()=>"element")?.()][0]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var obj={prop:(console.log("foo"),console.log("bar"),2),none:null,pair:2};console.log(obj.prop,obj.none,obj.pair),console.log(function(){return"value"}(),"element");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function foo(){return console.log("foo"),1}function bar(){return console.log("bar"),2}var obj={prop:(foo(),bar()),none:null,pair:2};console.log(obj.prop,obj.none,obj.pair);var x=function(){return"value"}();console.log(x,"element");
```

## prints {"mode":"copy"}: code

```
function foo() {
	console.log("foo");
	return 1;
}
function bar() {
	console.log("bar");
	return 2;
}
var obj = {
	prop: (() => (foo(), bar()))?.(),
	none: (() => null)?.(),
	pair: (() => (1, 2))?.()
};
console.log(obj.prop, obj.none, obj.pair);
var x;
x = (function () {
	return "value";
})?.();
console.log(x, [(() => "element")?.()][0]);

```
