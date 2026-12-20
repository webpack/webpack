## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,129|80,129|78,80]// var[130,133] name[134,140] =[141,142] ([143,144] function[144,152] ([153,154] )[154,155] {[156,157] function[159,167] name[168,173] ([173,174] )[174,175] {[176,177] name[180,187] .[187,188] name[188,191] ([191,192] string[192,200|193,199]="called" )[200,201] ;[201,202] }[204,205] return[207,213] name[214,219] ;[219,220] }[221,222] )[222,223] ([223,224] )[224,225] ;[225,226] name[227,233] ([233,234] )[234,235] ;[235,236] var[237,240] name[241,247] =[248,249] ([250,251] function[251,259] ([260,261] )[261,262] {[263,264] function[266,274] name[275,280] ([280,281] )[281,282] {[283,284] return[287,293] num[294,295] ;[295,296] }[298,299] return[301,307] name[308,313] ;[313,314] }[315,316] )[316,317] ([317,318] )[318,319] ;[319,320] name[321,327] .[327,328] name[328,329] =[330,331] num[332,333] ;[333,334] var[335,338] name[339,345] =[346,347] ([348,349] function[349,357] ([358,359] )[359,360] {[361,362] function[364,372] name[373,378] ([378,379] name[379,384] )[384,385] {[386,387] name[390,397] .[397,398] name[398,401] ([401,402] name[402,407] [[407,408] num[408,409] ][409,410] )[410,411] ;[411,412] }[414,415] return[417,423] name[424,429] ;[429,430] }[431,432] )[432,433] ([433,434] )[434,435] ;[435,436] name[437,443] `[443,444] template[444,447] `[447,448] ;[448,449] var[450,453] name[454,460] =[461,462] ([463,464] function[464,472] ([473,474] )[474,475] {[476,477] function[479,487] name[488,493] ([493,494] )[494,495] {[496,497] return[500,506] num[507,508] ;[508,509] }[511,512] return[514,520] name[521,526] ;[526,527] }[528,529] )[529,530] ([530,531] )[531,532] ;[532,533] name[534,541] .[541,542] name[542,545] ([545,546] name[546,552] ([552,553] )[553,554] )[554,555] ;[555,556] end=557
```

## parses: tree

```
Program[0,557] sourceType="module"
  body[0]: VariableDeclaration[130,226] kind="var"
    declarations: VariableDeclarator[134,225]
      id: Identifier[134,140] name="called"
      init: CallExpression[143,225]
        callee: FunctionExpression[144,222]
          body: BlockStatement[156,222]
            body[0]: FunctionDeclaration[159,205]
              id: Identifier[168,173] name="inner"
              body: BlockStatement[176,205]
                body: ExpressionStatement[180,202]
                  expression: CallExpression[180,201]
                    callee: MemberExpression[180,191]
                      object: Identifier[180,187] name="console"
                      property: Identifier[188,191] name="log"
                    arguments: Literal[192,200] value="called" raw="\"called\""
            body[1]: ReturnStatement[207,220]
              argument: Identifier[214,219] name="inner"
  body[1]: ExpressionStatement[227,236]
    expression: CallExpression[227,235]
      callee: Identifier[227,233] name="called"
  body[2]: VariableDeclaration[237,320] kind="var"
    declarations: VariableDeclarator[241,319]
      id: Identifier[241,247] name="marked"
      init: CallExpression[250,319]
        callee: FunctionExpression[251,316]
          body: BlockStatement[263,316]
            body[0]: FunctionDeclaration[266,299]
              id: Identifier[275,280] name="inner"
              body: BlockStatement[283,299]
                body: ReturnStatement[287,296]
                  argument: Literal[294,295] value=1 raw="1"
            body[1]: ReturnStatement[301,314]
              argument: Identifier[308,313] name="inner"
  body[3]: ExpressionStatement[321,334]
    expression: AssignmentExpression[321,333] operator="="
      left: MemberExpression[321,329]
        object: Identifier[321,327] name="marked"
        property: Identifier[328,329] name="x"
      right: Literal[332,333] value=2 raw="2"
  body[4]: VariableDeclaration[335,436] kind="var"
    declarations: VariableDeclarator[339,435]
      id: Identifier[339,345] name="tagged"
      init: CallExpression[348,435]
        callee: FunctionExpression[349,432]
          body: BlockStatement[361,432]
            body[0]: FunctionDeclaration[364,415]
              id: Identifier[373,378] name="inner"
              params: Identifier[379,384] name="parts"
              body: BlockStatement[386,415]
                body: ExpressionStatement[390,412]
                  expression: CallExpression[390,411]
                    callee: MemberExpression[390,401]
                      object: Identifier[390,397] name="console"
                      property: Identifier[398,401] name="log"
                    arguments: MemberExpression[402,410] computed
                      object: Identifier[402,407] name="parts"
                      property: Literal[408,409] value=0 raw="0"
            body[1]: ReturnStatement[417,430]
              argument: Identifier[424,429] name="inner"
  body[5]: ExpressionStatement[437,449]
    expression: TaggedTemplateExpression[437,448]
      tag: Identifier[437,443] name="tagged"
      quasi: TemplateLiteral[443,448]
        quasis: TemplateElement[444,447] value={"raw":"tag","cooked":"tag"} tail
  body[6]: VariableDeclaration[450,533] kind="var"
    declarations: VariableDeclarator[454,532]
      id: Identifier[454,460] name="passed"
      init: CallExpression[463,532]
        callee: FunctionExpression[464,529]
          body: BlockStatement[476,529]
            body[0]: FunctionDeclaration[479,512]
              id: Identifier[488,493] name="inner"
              body: BlockStatement[496,512]
                body: ReturnStatement[500,509]
                  argument: Literal[507,508] value=3 raw="3"
            body[1]: ReturnStatement[514,527]
              argument: Identifier[521,526] name="inner"
  body[7]: ExpressionStatement[534,556]
    expression: CallExpression[534,555]
      callee: MemberExpression[534,545]
        object: Identifier[534,541] name="console"
        property: Identifier[542,545] name="log"
      arguments: CallExpression[546,554]
        callee: Identifier[546,552] name="passed"
```

## prints {"mode":"beautify"}: code

```
var called =
  function () {
    function inner() {
      console.log("called");
    }
    return inner;
  }();
called();
var marked =
  function () {
    function inner() {
      return 1;
    }
    return inner;
  }();
marked.x = 2;
var tagged =
  function () {
    function inner(parts) {
      console.log(parts[0]);
    }
    return inner;
  }();
tagged`tag`;
var passed =
  function () {
    function inner() {
      return 3;
    }
    return inner;
  }();
console.log(passed());
```

## prints {"mode":"minify"}: code

```
var called=function(){function inner(){console.log("called")}return inner}();called();var marked=function(){function inner(){return 1}return inner}();marked.x=2;var tagged=function(){function inner(parts){console.log(parts[0])}return inner}();tagged`tag`;var passed=function(){function inner(){return 3}return inner}();console.log(passed());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(){console.log("called")})();(function(){return 1}).x=2;(function(parts){console.log(parts[0])})`tag`;console.log(function(){return 3}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var called=function(){console.log("called")};called();var marked=function(){return 1};marked.x=2;var tagged=function(parts){console.log(parts[0])};tagged`tag`;var passed=function(){return 3};console.log(passed());
```

## prints {"mode":"copy"}: code

```
// A name set to a call returning a function declared there opens a statement
// as that function, which takes parentheses there.
var called = (function () {
	function inner() {
		console.log("called");
	}
	return inner;
})();
called();
var marked = (function () {
	function inner() {
		return 1;
	}
	return inner;
})();
marked.x = 2;
var tagged = (function () {
	function inner(parts) {
		console.log(parts[0]);
	}
	return inner;
})();
tagged`tag`;
var passed = (function () {
	function inner() {
		return 3;
	}
	return inner;
})();
console.log(passed());

```
