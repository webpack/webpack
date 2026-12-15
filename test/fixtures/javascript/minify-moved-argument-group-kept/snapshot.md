## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] var[32,35] name[36,39] =[40,41] {[42,43] name[44,49] :[49,50] num[51,52] }[53,54] ;[54,55] function[57,65] name[66,70] ([70,71] )[71,72] {[73,74] name[77,80] =[81,82] {[83,84] name[85,90] :[90,91] num[92,93] }[94,95] ;[95,96] return[99,105] num[106,107] ;[107,108] }[110,111] ([113,114] function[114,122] ([123,124] name[124,128] ,[128,129] name[130,137] )[137,138] {[139,140] if[143,145] ([146,147] name[147,151] ==/!=/===/!==[152,155] name[156,163] )[163,164] name[165,168] .[168,169] name[169,173] ([173,174] string[174,180|175,179]="same" )[180,181] ;[181,182] name[185,188] .[188,189] name[189,193] ([193,194] string[194,200|195,199]="tail" )[200,201] ;[201,202] }[204,205] )[205,206] ([206,207] name[207,210] .[210,211] name[211,216] ,[216,217] name[218,222] ([222,223] )[223,224] )[224,225] ;[225,226] }[227,228] name[229,232] ([232,233] )[233,234] ;[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,251] .[251,252] name[252,256] ([256,257] )[257,258] )[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,228]
    id: Identifier[23,26] name="run"
    body: BlockStatement[29,228]
      body[0]: VariableDeclaration[32,55] kind="var"
        declarations: VariableDeclarator[36,54]
          id: Identifier[36,39] name="box"
          init: ObjectExpression[42,54]
            properties: Property[44,52] kind="init"
              key: Identifier[44,49] name="value"
              value: Literal[51,52] value=1 raw="1"
      body[1]: FunctionDeclaration[57,111]
        id: Identifier[66,70] name="swap"
        body: BlockStatement[73,111]
          body[0]: ExpressionStatement[77,96]
            expression: AssignmentExpression[77,95] operator="="
              left: Identifier[77,80] name="box"
              right: ObjectExpression[83,95]
                properties: Property[85,93] kind="init"
                  key: Identifier[85,90] name="value"
                  value: Literal[92,93] value=2 raw="2"
          body[1]: ReturnStatement[99,108]
            argument: Literal[106,107] value=2 raw="2"
      body[2]: ExpressionStatement[113,226]
        expression: CallExpression[113,225]
          callee: FunctionExpression[114,205]
            params[0]: Identifier[124,128] name="read"
            params[1]: Identifier[130,137] name="written"
            body: BlockStatement[139,205]
              body[0]: IfStatement[143,182]
                test: BinaryExpression[147,163] operator="==="
                  left: Identifier[147,151] name="read"
                  right: Identifier[156,163] name="written"
                consequent: ExpressionStatement[165,182]
                  expression: CallExpression[165,181]
                    callee: MemberExpression[165,173]
                      object: Identifier[165,168] name="log"
                      property: Identifier[169,173] name="push"
                    arguments: Literal[174,180] value="same" raw="\"same\""
              body[1]: ExpressionStatement[185,202]
                expression: CallExpression[185,201]
                  callee: MemberExpression[185,193]
                    object: Identifier[185,188] name="log"
                    property: Identifier[189,193] name="push"
                  arguments: Literal[194,200] value="tail" raw="\"tail\""
          arguments[0]: MemberExpression[207,216]
            object: Identifier[207,210] name="box"
            property: Identifier[211,216] name="value"
          arguments[1]: CallExpression[218,224]
            callee: Identifier[218,222] name="swap"
  body[2]: ExpressionStatement[229,235]
    expression: CallExpression[229,234]
      callee: Identifier[229,232] name="run"
  body[3]: ExpressionStatement[236,260]
    expression: CallExpression[236,259]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments: CallExpression[248,258]
        callee: MemberExpression[248,256]
          object: Identifier[248,251] name="log"
          property: Identifier[252,256] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run() {
  var box = { value: 1 };
  function swap() {
    box = { value: 2 };
    return 2;
  }
  (
    function(read, written) {
      if (read === written) log.push("same");
      log.push("tail");
    }
  )(box.value, swap());
}
run();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(){var box={value:1};function swap(){box={value:2};return 2}(function(read,written){if(read===written)log.push("same");log.push("tail")})(box.value,swap())}run();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(){var box={value:1};(function(read,written){read===written&&log.push("same"),log.push("tail")})(box.value,(box={value:2},2))}run(),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function run(){var box={value:1};(function(read,written){read===written&&log.push(`same`),log.push(`tail`)})(box.value,(box={value:2},2))}run(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run() {
	var box = { value: 1 };
	function swap() {
		box = { value: 2 };
		return 2;
	}
	(function (read, written) {
		if (read === written) log.push("same");
		log.push("tail");
	})(box.value, swap());
}
run();
console.log(log.join());

```
