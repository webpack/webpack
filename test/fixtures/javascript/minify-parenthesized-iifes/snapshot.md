## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] ,[16,17] name[18,24] )[24,25] {[26,27] var[32,35] name[36,41] =[42,43] name[44,53] [[53,54] num[54,55] ][55,56] ;[56,57] name[62,67] =[68,69] string[70,79|71,78]="changed" ;[79,80] name[85,94] [[94,95] num[95,96] ][96,97] =[98,99] num[100,101] ;[101,102] name[107,114] .[114,115] name[115,118] ([118,119] name[119,124] ,[124,125] name[126,132] ,[132,133] name[134,139] ,[139,140] name[141,150] [[150,151] num[151,152] ][152,153] ,[153,154] name[155,164] [[164,165] num[165,166] ][166,167] )[167,168] ;[168,169] }[170,171] )[171,172] ([172,173] string[173,183|174,182]="original" ,[183,184] num[185,186] )[186,187] ;[187,188] var[189,192] name[193,200] =[201,202] [[203,204] ][204,205] ;[205,206] ([207,208] function[208,216] ([217,218] name[218,223] )[223,224] {[225,226] function[231,239] name[240,244] ([244,245] )[245,246] {[247,248] return[249,255] name[256,261] ;[261,262] }[263,264] name[269,276] .[276,277] name[277,281] ([281,282] name[282,286] )[286,287] ;[287,288] name[293,298] =[299,300] num[301,302] ;[302,303] }[304,305] )[305,306] ([306,307] num[307,308] )[308,309] ;[309,310] name[311,318] .[318,319] name[319,322] ([322,323] name[323,330] [[330,331] num[331,332] ][332,333] ([333,334] )[334,335] )[335,336] ;[336,337] function[338,346] name[347,353] ([353,354] name[354,359] )[359,360] {[361,362] name[363,370] .[370,371] name[371,374] ([374,375] name[375,380] )[380,381] ;[381,382] return[383,389] name[390,395] ;[395,396] }[397,398] ([399,400] function[400,408] ([409,410] name[410,415] =[416,417] name[418,424] ([424,425] string[425,441|426,440]="default effect" )[441,442] )[442,443] {[444,445] }[445,446] )[447,448] ([448,449] )[449,450] ;[450,451] end=452
```

## parses: tree

```
Program[0,452] sourceType="module"
  body[0]: ExpressionStatement[0,188]
    expression: CallExpression[0,187]
      callee: FunctionExpression[1,171]
        params[0]: Identifier[11,16] name="first"
        params[1]: Identifier[18,24] name="second"
        body: BlockStatement[26,171]
          body[0]: VariableDeclaration[32,57] kind="var"
            declarations: VariableDeclarator[36,56]
              id: Identifier[36,41] name="saved"
              init: MemberExpression[44,56] computed
                object: Identifier[44,53] name="arguments"
                property: Literal[54,55] value=0 raw="0"
          body[1]: ExpressionStatement[62,80]
            expression: AssignmentExpression[62,79] operator="="
              left: Identifier[62,67] name="first"
              right: Literal[70,79] value="changed" raw="\"changed\""
          body[2]: ExpressionStatement[85,102]
            expression: AssignmentExpression[85,101] operator="="
              left: MemberExpression[85,97] computed
                object: Identifier[85,94] name="arguments"
                property: Literal[95,96] value=1 raw="1"
              right: Literal[100,101] value=7 raw="7"
          body[3]: ExpressionStatement[107,169]
            expression: CallExpression[107,168]
              callee: MemberExpression[107,118]
                object: Identifier[107,114] name="console"
                property: Identifier[115,118] name="log"
              arguments[0]: Identifier[119,124] name="first"
              arguments[1]: Identifier[126,132] name="second"
              arguments[2]: Identifier[134,139] name="saved"
              arguments[3]: MemberExpression[141,153] computed
                object: Identifier[141,150] name="arguments"
                property: Literal[151,152] value=0 raw="0"
              arguments[4]: MemberExpression[155,167] computed
                object: Identifier[155,164] name="arguments"
                property: Literal[165,166] value=1 raw="1"
      arguments[0]: Literal[173,183] value="original" raw="\"original\""
      arguments[1]: Literal[185,186] value=2 raw="2"
  body[1]: VariableDeclaration[189,206] kind="var"
    declarations: VariableDeclarator[193,205]
      id: Identifier[193,200] name="readers"
      init: ArrayExpression[203,205]
  body[2]: ExpressionStatement[207,310]
    expression: CallExpression[207,309]
      callee: FunctionExpression[208,305]
        params: Identifier[218,223] name="value"
        body: BlockStatement[225,305]
          body[0]: FunctionDeclaration[231,264]
            id: Identifier[240,244] name="read"
            body: BlockStatement[247,264]
              body: ReturnStatement[249,262]
                argument: Identifier[256,261] name="value"
          body[1]: ExpressionStatement[269,288]
            expression: CallExpression[269,287]
              callee: MemberExpression[269,281]
                object: Identifier[269,276] name="readers"
                property: Identifier[277,281] name="push"
              arguments: Identifier[282,286] name="read"
          body[2]: ExpressionStatement[293,303]
            expression: AssignmentExpression[293,302] operator="="
              left: Identifier[293,298] name="value"
              right: Literal[301,302] value=3 raw="3"
      arguments: Literal[307,308] value=2 raw="2"
  body[3]: ExpressionStatement[311,337]
    expression: CallExpression[311,336]
      callee: MemberExpression[311,322]
        object: Identifier[311,318] name="console"
        property: Identifier[319,322] name="log"
      arguments: CallExpression[323,335]
        callee: MemberExpression[323,333] computed
          object: Identifier[323,330] name="readers"
          property: Literal[331,332] value=0 raw="0"
  body[4]: FunctionDeclaration[338,398]
    id: Identifier[347,353] name="record"
    params: Identifier[354,359] name="value"
    body: BlockStatement[361,398]
      body[0]: ExpressionStatement[363,382]
        expression: CallExpression[363,381]
          callee: MemberExpression[363,374]
            object: Identifier[363,370] name="console"
            property: Identifier[371,374] name="log"
          arguments: Identifier[375,380] name="value"
      body[1]: ReturnStatement[383,396]
        argument: Identifier[390,395] name="value"
  body[5]: ExpressionStatement[399,451]
    expression: CallExpression[399,450]
      callee: FunctionExpression[400,446]
        params: AssignmentPattern[410,442]
          left: Identifier[410,415] name="value"
          right: CallExpression[418,442]
            callee: Identifier[418,424] name="record"
            arguments: Literal[425,441] value="default effect" raw="\"default effect\""
        body: BlockStatement[444,446]
```

## prints {"mode":"beautify"}: code

```
(
  function(first, second) {
    var saved = arguments[0];
    first = "changed";
    arguments[1] = 7;
    console.log(first, second, saved, arguments[0], arguments[1]);
  }
)("original", 2);
var readers = [];
(
  function(value) {
    function read() {
      return value;
    }
    readers.push(read);
    value = 3;
  }
)(2);
console.log(readers[0]());
function record(value) {
  console.log(value);
  return value;
}
(function(value = record("default effect")) {})();
```

## prints {"mode":"minify"}: code

```
(function(first,second){var saved=arguments[0];first="changed";arguments[1]=7;console.log(first,second,saved,arguments[0],arguments[1])})("original",2);var readers=[];(function(value){function read(){return value}readers.push(read);value=3})(2);console.log(readers[0]());function record(value){console.log(value);return value}(function(value=record("default effect")){})();
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
(function(first,second){var saved=arguments[0];first=`changed`,arguments[1]=7,console.log(first,second,saved,arguments[0],arguments[1])})(`original`,2);var readers=[];(function(value){readers.push(function(){return value}),value=3})(2);console.log(readers[0]());function record(value){return console.log(value),value}(function(value=record(`default effect`)){})();
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
(function(e,n){var r=arguments[0];e=`changed`,arguments[1]=7,console.log(e,n,r,arguments[0],arguments[1])})(`original`,2);var readers=[];(function(e){readers.push(function(){return e}),e=3})(2);console.log(readers[0]());function record(e){return console.log(e),e}(function(e=record(`default effect`)){})();
```

## prints {"mode":"copy"}: code

```
(function (first, second) {
    var saved = arguments[0];
    first = "changed";
    arguments[1] = 7;
    console.log(first, second, saved, arguments[0], arguments[1]);
})("original", 2);
var readers = [];
(function (value) {
    function read() { return value; }
    readers.push(read);
    value = 3;
})(2);
console.log(readers[0]());
function record(value) { console.log(value); return value; }
(function (value = record("default effect")) {} )();

```
